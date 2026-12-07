import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { io } from "socket.io-client";
import {
  MdBlock,
  MdSwapHoriz,
  MdContentCopy,
  MdVolumeUp,
  MdVolumeOff,
  MdSettings,
  MdLogout,
  MdSort,
  MdAutorenew,
  MdTimer
} from "react-icons/md";
import { FaCrown, FaTrophy } from "react-icons/fa";

import * as S from "./styles";
import { Carta } from "../../components/Carta";
import { Modal, Botao } from "../../components/Modal";
import { Confete } from "../../components/Confete";
import { AvatarCronometro } from "../../components/Cronometro";
import { useRestante, useCronometro, corDoTempo } from "../../hooks/useRestante";
import {
  comecarService,
  jogarCarta,
  comprarCartaService,
  escolherCorService,
  duoService,
  contestarService
} from "../../services/GameService";
import { tocar, somAtivo, definirSom, destravarAudio } from "../../services/sons";
import { mostrarToast } from "../../services/toast";
import { TEMAS, CORES_JOGO, temaDaCor, corDoJogador } from "../../styles/tema";

const DURACAO_VOO = 420;
const ORDEM_VALOR = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "pular", "inverter", "+2", "coringa", "+4"];
const CANTOS_RODA = ["100% 10px 10px 10px", "10px 100% 10px 10px", "10px 10px 10px 100%", "10px 10px 100% 10px"];

let sequencia = 0;
const novoId = () => ++sequencia;

/* =======================
   UTILITÁRIOS
======================= */

// Mantém o id local das cartas que continuam na mão e marca as novas
function mesclarMao(anterior, cartas) {
  const sobrando = [...anterior];
  return cartas.map((c) => {
    const i = sobrando.findIndex((a) => a.cor === c.cor && a.valor === c.valor);
    if (i !== -1) {
      const [mantida] = sobrando.splice(i, 1);
      return mantida;
    }
    return { ...c, uid: novoId(), nova: true };
  });
}

function ordenar(mao, modo) {
  if (!modo) return mao;
  const indiceCor = (c) => {
    const i = CORES_JOGO.indexOf(c.cor);
    return i === -1 ? 9 : i;
  };
  const indiceValor = (c) => ORDEM_VALOR.indexOf(c.valor);

  return [...mao].sort(
    modo === "cor"
      ? (a, b) => indiceCor(a) - indiceCor(b) || indiceValor(a) - indiceValor(b)
      : (a, b) => indiceValor(a) - indiceValor(b) || indiceCor(a) - indiceCor(b)
  );
}

// Distribui os adversários num arco: o próximo a jogar fica à esquerda
function posicoes(n) {
  if (n === 0) return [];
  if (n === 1) return [{ x: 50, y: 13 }];
  const abertura = n === 2 ? 110 : n === 3 ? 180 : 220;
  const inicio = 90 + abertura / 2;
  return Array.from({ length: n }, (_, i) => {
    const angulo = ((inicio - (abertura * i) / (n - 1)) * Math.PI) / 180;
    return { x: 50 + 42 * Math.cos(angulo), y: 54 - 41 * Math.sin(angulo) };
  });
}

const elemento = (alvo) => document.querySelector(`[data-alvo="${alvo}"]`);

function centroDe(origem) {
  if (!origem) return null;
  const r = origem instanceof DOMRect ? origem : origem.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/* =======================
   PEQUENOS COMPONENTES
======================= */

// Barra de tempo: escondida até faltarem 5 segundos
function BarraTempo({ ativo, prazo }) {
  const { visivel, fracao } = useCronometro(ativo, prazo);

  return (
    <S.BarraTempo $visivel={visivel}>
      <div style={{ width: `${fracao * 100}%`, background: corDoTempo(fracao) }} />
    </S.BarraTempo>
  );
}

// Toca o "tic" nos últimos 3 segundos da minha vez
function Tique({ ativo, prazo }) {
  const restante = useRestante(ativo ? prazo : null);
  const segundos = Math.ceil(restante / 1000);
  const ultimo = useRef(null);

  useEffect(() => {
    ultimo.current = null;
  }, [prazo]);

  useEffect(() => {
    if (!ativo) return;
    if (segundos > 0 && segundos <= 3 && ultimo.current !== segundos) {
      ultimo.current = segundos;
      tocar("tick");
    }
  }, [segundos, ativo]);

  return null;
}

function AnelDirecao({ sentido }) {
  return (
    <svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="5 5" />
      <g transform={sentido < 0 ? "translate(100,0) scale(-1,1)" : undefined}>
        {[0, 120, 240].map((graus) => (
          <polygon key={graus} points="45,0.5 56,4 45,7.5" fill="currentColor" transform={`rotate(${graus} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}

/* =======================
   TELA DO JOGO
======================= */

export function Game() {
  const { codigoSala } = useParams();
  const navigate = useNavigate();

  const eu = useMemo(() => sessionStorage.getItem("codigoJogador"), []);
  const meuNick = useMemo(() => sessionStorage.getItem("nick") || "", []);

  const [lobby, setLobby] = useState([]);
  const [mesa, setMesa] = useState(null);
  const [prazo, setPrazo] = useState(null);
  const [pilha, setPilha] = useState([]);
  const [mao, setMao] = useState([]);
  const [ganhador, setGanhador] = useState(null);

  const [banner, setBanner] = useState(null);
  const [efeitos, setEfeitos] = useState({});
  const [voos, setVoos] = useState([]);
  const [ondas, setOndas] = useState([]);
  const [giros, setGiros] = useState(0);
  const [tremendo, setTremendo] = useState(null);

  const [config, setConfig] = useState(() => {
    try {
      return { mao: 96, mesa: 118, ...JSON.parse(localStorage.getItem("duo-config") || "{}") };
    } catch {
      return { mao: 96, mesa: 118 };
    }
  });
  const [modoOrdem, setModoOrdem] = useState(() => localStorage.getItem("duo-ordem") || "");
  const [modalConfig, setModalConfig] = useState(false);
  const [som, setSom] = useState(somAtivo());
  const [iniciando, setIniciando] = useState(false);
  const [conectado, setConectado] = useState(true);
  const [indisponivel, setIndisponivel] = useState(null);
  const [larguraTela, setLarguraTela] = useState(window.innerWidth);
  const [alturaTela, setAlturaTela] = useState(window.innerHeight);

  const mesaRef = useRef(null);
  const lobbyRef = useRef([]);
  const configRef = useRef(config);
  const ordemRef = useRef(modoOrdem);
  const handlers = useRef({});
  const socketRef = useRef(null);

  configRef.current = config;
  ordemRef.current = modoOrdem;

  /* ---------- efeitos visuais ---------- */

  function mostrarBanner(texto, { icone = null, fundo, cor, duracao = 2000 } = {}) {
    const id = novoId();
    setBanner({ id, texto, icone, fundo, cor, duracao });
    setTimeout(() => setBanner((b) => (b && b.id === id ? null : b)), duracao);
  }

  function efeitoNoAssento(jogadorId, tipo, texto) {
    const chave = novoId();
    setEfeitos((e) => ({ ...e, [jogadorId]: { tipo, texto, chave } }));
    setTimeout(() => {
      setEfeitos((e) => (e[jogadorId]?.chave === chave ? { ...e, [jogadorId]: undefined } : e));
    }, 1700);
  }

  // Faz cartas voarem entre dois pontos da tela. Retorna a duração total (ms).
  function voar({ de, para, carta = null, quantidade = 1, intervalo = 110, atraso = 0, tamanho, escalaInicial = 0.5, escalaFinal = 1 }) {
    // Aba em segundo plano não roda animações: não acumula cartas voando
    if (document.hidden) return 0;

    const a = centroDe(de);
    const b = centroDe(para);
    if (!a || !b) return 0;

    const novos = Array.from({ length: quantidade }, (_, i) => ({
      id: novoId(),
      carta,
      tamanho,
      x: a.x,
      y: a.y,
      dx: b.x - a.x,
      dy: b.y - a.y,
      atraso: atraso + i * intervalo,
      s0: escalaInicial,
      s1: escalaFinal,
      rot: Math.random() * 30 - 15
    }));

    setVoos((v) => [...v, ...novos]);

    // Garantia de limpeza caso o evento de fim da animação não dispare
    const duracaoTotal = atraso + DURACAO_VOO + (quantidade - 1) * intervalo;
    const ids = novos.map((x) => x.id);
    setTimeout(() => setVoos((v) => v.filter((x) => !ids.includes(x.id))), duracaoTotal + 500);

    return duracaoTotal;
  }

  function empilhar(carta) {
    if (!carta) return;
    setPilha((p) => [...p.slice(-3), { id: novoId(), carta, rot: Math.random() * 24 - 12 }]);
  }

  function trocarTopo(carta) {
    setPilha((p) =>
      p.length ? [...p.slice(0, -1), { ...p[p.length - 1], carta }] : [{ id: novoId(), carta, rot: 0 }]
    );
  }

  function sincronizarTopo(carta) {
    setPilha((p) => {
      const topo = p[p.length - 1]?.carta;
      if (!carta || (topo && topo.cor === carta.cor && topo.valor === carta.valor)) return p;
      return [...p.slice(-3), { id: novoId(), carta, rot: Math.random() * 24 - 12 }];
    });
  }

  function nomeDe(id, estado) {
    if (id === eu) return "Você";
    const lista = estado?.jogadores || mesaRef.current?.jogadores || lobbyRef.current;
    return lista.find((j) => j.id === id)?.nick || "Alguém";
  }

  /* ---------- eventos do servidor ---------- */

  function aoIniciar(estado) {
    mesaRef.current = estado;
    setMesa(estado);
    setGanhador(null);
    setPrazo(estado.tempoRestante != null ? Date.now() + estado.tempoRestante : null);
    setPilha([{ id: novoId(), carta: estado.cartaMesa, rot: 0 }]);

    tocar("embaralhar");
    mostrarBanner("A partida começou!", { icone: <MdAutorenew />, duracao: 1600 });

    // Distribui algumas cartas viradas para cada jogador
    requestAnimationFrame(() => {
      estado.jogadores.forEach((j, i) => {
        voar({
          de: elemento("baralho"),
          para: elemento(j.id),
          quantidade: 3,
          intervalo: 80,
          atraso: i * 90,
          tamanho: configRef.current.mesa * 0.7,
          escalaInicial: 1,
          escalaFinal: j.id === eu ? 0.9 : 0.35
        });
      });
    });

    if (estado.jogadorAtual === eu) setTimeout(() => tocar("vez"), 1000);
  }

  function aplicarEfeitoVisual(acao, estado) {
    const alvo = acao.alvo;
    const autor = nomeDe(acao.jogador, estado);

    if (acao.efeito === "pular") {
      tocar("pular");
      efeitoNoAssento(alvo, "pular");
      mostrarBanner(alvo === eu ? "Você foi bloqueado!" : `${nomeDe(alvo, estado)} foi bloqueado!`, {
        icone: <MdBlock />,
        fundo: "linear-gradient(180deg, rgba(229,57,53,0.95), rgba(158,11,11,0.95))"
      });
    }

    if (acao.efeito === "inverter") {
      tocar("inverter");
      setGiros((g) => g + 1);
      if (alvo) efeitoNoAssento(alvo, "pular");
      mostrarBanner(
        alvo
          ? `Sentido invertido — ${alvo === eu ? "você perdeu" : `${nomeDe(alvo, estado)} perdeu`} a vez`
          : "Sentido invertido!",
        { icone: <MdSwapHoriz />, fundo: "linear-gradient(180deg, rgba(30,111,217,0.95), rgba(10,63,145,0.95))" }
      );
    }

    if (acao.efeito === "+2" || acao.efeito === "+4") {
      tocar("mais");
      efeitoNoAssento(alvo, "mais", `+${acao.acumulado}`);

      const base = acao.efeito === "+2" ? 2 : 4;
      const acumulou = acao.acumulado > base;

      const texto =
        alvo === eu
          ? `${autor} jogou ${acao.efeito} em você! Jogue um ${acao.efeito} ou compre ${acao.acumulado}`
          : `${autor} jogou ${acao.efeito} em ${nomeDe(alvo, estado)}${acumulou ? ` — acumulado +${acao.acumulado}` : ""}`;

      mostrarBanner(texto, {
        fundo: "linear-gradient(180deg, rgba(255,112,67,0.96), rgba(198,40,40,0.96))",
        duracao: 2600
      });
    }
  }

  function aoAtualizar(estado) {
    const anterior = mesaRef.current;
    mesaRef.current = estado;
    setMesa(estado);
    setPrazo(estado.tempoRestante != null ? Date.now() + estado.tempoRestante : null);

    const acao = estado.acao || {};
    const autor = acao.jogador;
    const souEu = autor === eu;
    const tamanho = configRef.current.mesa;
    let atraso = 0;

    switch (acao.tipo) {
      case "jogou":
      case "coringa": {
        // Minhas jogadas já voaram no clique
        if (!souEu) {
          voar({ de: elemento(autor), para: elemento("descarte"), carta: acao.carta, tamanho, escalaInicial: 0.4 });
          tocar("jogar");
          setTimeout(() => empilhar(acao.carta), DURACAO_VOO);
        }
        atraso = DURACAO_VOO;

        if (acao.tipo === "coringa" && !souEu) {
          mostrarBanner(
            `${nomeDe(autor, estado)} jogou ${acao.carta.valor === "+4" ? "um +4" : "um coringa"} e está escolhendo a cor…`,
            { duracao: 1800 }
          );
        }
        break;
      }

      case "cor": {
        const tema = temaDaCor(acao.cor);
        trocarTopo(acao.carta);
        tocar("cor");
        setOndas((o) => [...o, { id: novoId(), cor: tema.base }]);
        if (acao.automatico) efeitoNoAssento(autor, "tempo");
        if (!acao.efeito) {
          mostrarBanner(
            `${acao.automatico ? "Tempo esgotado! " : ""}${nomeDe(autor, estado)} escolheu ${tema.nome.toLowerCase()}`,
            { fundo: `linear-gradient(180deg, ${tema.claro}, ${tema.escuro})` }
          );
        }
        atraso = 350;
        break;
      }

      case "comprou": {
        sincronizarTopo(estado.cartaMesa);
        voar({
          de: elemento("baralho"),
          para: elemento(autor),
          quantidade: acao.quantidade,
          tamanho: tamanho * 0.8,
          escalaInicial: 1,
          escalaFinal: souEu ? 1 : 0.35
        });
        tocar("comprar", acao.quantidade);

        if (acao.automatico) {
          tocar("tempo");
          efeitoNoAssento(autor, "tempo");
        }
        setTimeout(() => efeitoNoAssento(autor, "compra", `+${acao.quantidade}`), acao.automatico ? 900 : 0);

        const nome = nomeDe(autor, estado);
        const texto = acao.penalidade
          ? `${nome} comprou ${acao.quantidade} cartas`
          : `${nome} comprou uma carta e passou a vez`;

        mostrarBanner(`${acao.automatico ? "Tempo esgotado! " : ""}${texto}`, {
          icone: acao.automatico ? <MdTimer /> : null,
          fundo: acao.penalidade
            ? "linear-gradient(180deg, rgba(229,57,53,0.95), rgba(158,11,11,0.95))"
            : "linear-gradient(180deg, rgba(52,210,123,0.95), rgba(31,157,85,0.95))"
        });
        break;
      }

      case "duo":
        tocar("duo");
        efeitoNoAssento(autor, "duo", "DUO!");
        mostrarBanner(souEu ? "Você gritou DUO!" : `${nomeDe(autor, estado)} gritou DUO!`, {
          fundo: "linear-gradient(180deg, rgba(255,224,102,0.97), rgba(245,183,0,0.97))",
          cor: "#1c2620",
          duracao: 1600
        });
        break;

      case "contestou": {
        tocar("contestar");
        voar({
          de: elemento("baralho"),
          para: elemento(acao.alvo),
          quantidade: acao.quantidade,
          tamanho: tamanho * 0.8,
          escalaInicial: 1,
          escalaFinal: acao.alvo === eu ? 1 : 0.35
        });
        setTimeout(() => tocar("comprar", acao.quantidade), 250);
        efeitoNoAssento(acao.alvo, "mais", `+${acao.quantidade}`);

        const alvo = nomeDe(acao.alvo, estado);
        const quem = nomeDe(autor, estado);
        mostrarBanner(
          acao.alvo === eu
            ? `${quem} te pegou! Você não gritou DUO e comprou ${acao.quantidade}`
            : `${quem} contestou! ${alvo} não gritou DUO e comprou ${acao.quantidade}`,
          { fundo: "linear-gradient(180deg, rgba(229,57,53,0.95), rgba(158,11,11,0.95))", duracao: 2400 }
        );
        break;
      }

      case "saiu":
        sincronizarTopo(estado.cartaMesa);
        tocar("sair");
        mostrarBanner(`${acao.nick} saiu da partida`);
        break;

      default:
        sincronizarTopo(estado.cartaMesa);
    }

    if (acao.efeito) setTimeout(() => aplicarEfeitoVisual(acao, estado), atraso);

    // Aviso sonoro quando a vez chega em mim
    const minhaVezAgora = estado.status === "jogando" && estado.jogadorAtual === eu;
    const eraMinhaVez = anterior?.status === "jogando" && anterior?.jogadorAtual === eu;
    if (minhaVezAgora && (!eraMinhaVez || acao.tipo === "comprou" || acao.efeito)) {
      setTimeout(() => tocar("vez"), atraso + (acao.efeito ? 650 : 250));
    }
  }

  // Reconexão: recebe a mesa como está, sem animações
  function aoEstadoAtual(estado) {
    mesaRef.current = estado;
    setMesa(estado);
    setPrazo(estado.tempoRestante != null ? Date.now() + estado.tempoRestante : null);
    setPilha(estado.cartaMesa ? [{ id: novoId(), carta: estado.cartaMesa, rot: 0 }] : []);
    setGanhador(estado.status === "finalizado" && estado.vencedor ? estado.vencedor : null);
  }

  function aoGanhador({ ganhador: nick, id }) {
    setTimeout(() => {
      setGanhador({ nick, id });
      tocar(id === eu ? "vitoria" : "derrota");
    }, DURACAO_VOO + 300);
  }

  function aoReceberCartas(cartas) {
    setMao((prev) => {
      const nova = !mesaRef.current || mesaRef.current.status === "finalizado";
      return ordenar(mesclarMao(nova ? [] : prev, cartas), ordemRef.current);
    });
    setTimeout(() => setMao((p) => p.map((c) => (c.nova ? { ...c, nova: false } : c))), 1200);
  }

  handlers.current = { aoIniciar, aoAtualizar, aoGanhador, aoReceberCartas, aoEstadoAtual };

  /* ---------- conexão ---------- */

  useEffect(() => {
    if (!eu) {
      navigate("/");
      return;
    }

    const socket = io(import.meta.env.VITE_BASE, {
      query: { codigoJogador: eu, codigoSala }
    });

    socket.on("connect", () => setConectado(true));
    socket.on("disconnect", () => setConectado(false));

    socket.on("novoJogador", (lista) => {
      const antes = lobbyRef.current;
      if (antes.length && lista.length > antes.length) tocar("entrar");
      lobbyRef.current = lista;
      setLobby(lista);
    });

    socket.on("suasCartas", (d) => handlers.current.aoReceberCartas(d.cartas));
    socket.on("partidaIniciada", (estado) => handlers.current.aoIniciar(estado));
    socket.on("atualizarMesa", (estado) => handlers.current.aoAtualizar(estado));
    socket.on("ganhador", (d) => handlers.current.aoGanhador(d));
    socket.on("estadoAtual", (estado) => handlers.current.aoEstadoAtual(estado));
    socket.on("salaIndisponivel", (d) => setIndisponivel(d.motivo));

    socketRef.current = socket;

    return () => socket.disconnect();
    // conecta uma única vez por montagem da tela
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const aoRedimensionar = () => {
      setLarguraTela(window.innerWidth);
      setAlturaTela(window.innerHeight);
    };
    const aoTocar = () => destravarAudio();
    window.addEventListener("resize", aoRedimensionar);
    window.addEventListener("pointerdown", aoTocar);
    return () => {
      window.removeEventListener("resize", aoRedimensionar);
      window.removeEventListener("pointerdown", aoTocar);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("duo-config", JSON.stringify(config));
  }, [config]);

  /* ---------- estado derivado ---------- */

  const jogadoresMesa = mesa?.jogadores || [];
  const listaBase = lobby.length ? lobby : jogadoresMesa;
  const jogadores = listaBase.map((j) => {
    const naMesa = jogadoresMesa.find((m) => m.id === j.id);
    return { ...j, cartas: naMesa?.cartasJogadorRestante ?? 0, duo: !!naMesa?.duo };
  });

  const meuIndice = jogadores.findIndex((j) => j.id === eu);
  const adversarios =
    meuIndice === -1 ? jogadores : [...jogadores.slice(meuIndice + 1), ...jogadores.slice(0, meuIndice)];
  const lugares = posicoes(adversarios.length);

  const hostId = jogadores.find((j) => j.host)?.id;
  const souHost = hostId === eu;
  const temHost = !!hostId || jogadores.length === 0;

  const emJogo = !!mesa && mesa.status !== "finalizado";
  const cartaTopo = mesa?.cartaMesa;
  const acumulador = mesa?.acumulador || 0;
  const minhaVez = emJogo && mesa.jogadorAtual === eu && mesa.status === "jogando";
  const escolhendoCor = emJogo && mesa.jogadorAtual === eu && mesa.status === "coringa";
  const vezMinhaQualquer = minhaVez || escolhendoCor;
  const nomeAtual = emJogo ? nomeDe(mesa.jogadorAtual) : "";
  const euNaMesa = jogadoresMesa.find((j) => j.id === eu);
  const duoPendente = emJogo ? mesa.duoPendente : null;

  // Cartas se ajustam à tela para a mesa não sobrepor os assentos
  const tMao = Math.round(Math.max(56, Math.min(config.mao, larguraTela < 600 ? 72 : 999, alturaTela * 0.16)));
  const tMesa = Math.round(Math.max(60, Math.min(config.mesa, larguraTela < 600 ? 88 : 999, (alturaTela - 300) * 0.32)));
  const temaTopo = temaDaCor(pilha[pilha.length - 1]?.carta?.cor || cartaTopo?.cor);

  function podeJogar(c) {
    if (!minhaVez || !cartaTopo) return false;
    if (acumulador > 0) return c.valor === cartaTopo.valor;
    if (c.valor === "coringa" || c.valor === "+4") return true;
    return c.cor === cartaTopo.cor || c.valor === cartaTopo.valor;
  }

  // DUO: com 1 carta (antes de ser contestado) ou com 2 cartas na vez, podendo jogar uma delas
  const podeGritarDuo =
    emJogo &&
    !euNaMesa?.duo &&
    ((mao.length === 1 && duoPendente === eu) || (mao.length === 2 && minhaVez && mao.some(podeJogar)));
  const podeContestar = !!duoPendente && duoPendente !== eu && jogadoresMesa.some((j) => j.id === duoPendente);

  // Leque da mão: sobrepõe as cartas para caber na tela
  const n = mao.length;
  const larguraDisponivel = Math.min(larguraTela * 0.94, 1300);
  const margem = n > 1 ? Math.max(-tMao * 0.78, Math.min(6, (larguraDisponivel - n * tMao) / (n - 1))) : 0;
  const anguloLeque = Math.min(3.5, 40 / Math.max(n, 1));

  /* ---------- ações do jogador ---------- */

  async function handleJogar(carta, evento) {
    destravarAudio();
    if (!emJogo) return;

    if (!podeJogar(carta)) {
      setTremendo(carta.uid);
      setTimeout(() => setTremendo((t) => (t === carta.uid ? null : t)), 450);
      tocar("erro");
      if (escolhendoCor) mostrarToast("Escolha uma cor primeiro");
      else if (mesa.jogadorAtual !== eu) mostrarToast(`Aguarde: é a vez de ${nomeAtual}`);
      else if (acumulador > 0) mostrarToast(`Jogue um ${cartaTopo.valor} ou compre ${acumulador} cartas`);
      else mostrarToast("Essa carta não combina com a mesa");
      return;
    }

    const retangulo = evento.currentTarget.getBoundingClientRect();
    const backup = mao;

    setMao((prev) => prev.filter((c) => c.uid !== carta.uid));
    voar({
      de: retangulo,
      para: elemento("descarte"),
      carta,
      tamanho: tMesa,
      escalaInicial: tMao / tMesa,
      escalaFinal: 1
    });
    tocar("jogar");
    setTimeout(() => empilhar({ cor: carta.cor, valor: carta.valor }), DURACAO_VOO);

    try {
      await jogarCarta(codigoSala, { cor: carta.cor, valor: carta.valor });
    } catch {
      setMao(backup);
      setTimeout(() => sincronizarTopo(mesaRef.current?.cartaMesa), DURACAO_VOO + 20);
    }
  }

  async function handleComprar() {
    destravarAudio();
    if (!emJogo) return;
    if (!minhaVez) {
      tocar("erro");
      mostrarToast(escolhendoCor ? "Escolha uma cor primeiro" : `Aguarde: é a vez de ${nomeAtual}`);
      return;
    }
    try {
      await comprarCartaService(codigoSala);
    } catch {
      // erro já exibido
    }
  }

  async function handleDuo() {
    destravarAudio();
    try {
      await duoService(codigoSala);
    } catch {
      // erro já exibido
    }
  }

  async function handleContestar() {
    destravarAudio();
    try {
      await contestarService(codigoSala);
    } catch {
      // alguém foi mais rápido: o servidor já resolveu
    }
  }

  async function handleCor(cor) {
    tocar("clique");
    try {
      await escolherCorService(codigoSala, cor);
    } catch {
      // erro já exibido
    }
  }

  async function handleComecar() {
    destravarAudio();
    try {
      setIniciando(true);
      await comecarService(codigoSala);
    } catch {
      // erro já exibido
    } finally {
      setIniciando(false);
    }
  }

  function alternarOrdem() {
    const proximo = modoOrdem === "cor" ? "valor" : "cor";
    setModoOrdem(proximo);
    localStorage.setItem("duo-ordem", proximo);
    setMao((m) => ordenar(m, proximo));
    tocar("clique");
    mostrarToast(proximo === "cor" ? "Cartas ordenadas por cor" : "Cartas ordenadas por número");
  }

  function alternarSom() {
    const novo = !som;
    definirSom(novo);
    setSom(novo);
    if (novo) tocar("clique");
  }

  function copiarCodigo() {
    navigator.clipboard?.writeText(codigoSala).then(
      () => mostrarToast("Código copiado!", "sucesso"),
      () => mostrarToast(`Código da sala: ${codigoSala}`)
    );
  }

  function sair() {
    socketRef.current?.emit("sair");
    sessionStorage.removeItem("codigoJogador");
    navigate("/");
  }

  /* ---------- render ---------- */

  return (
    <S.Tela>
      <S.BarraTopo>
        <S.Chip onClick={copiarCodigo} title="Copiar código da sala">
          Sala <b>{codigoSala}</b> <MdContentCopy />
        </S.Chip>

        {!conectado && <S.Chip as="div">Reconectando…</S.Chip>}

        <S.GrupoBotoes>
          <S.BotaoIcone onClick={alternarSom} title={som ? "Desligar sons" : "Ligar sons"}>
            {som ? <MdVolumeUp /> : <MdVolumeOff />}
          </S.BotaoIcone>
          <S.BotaoIcone onClick={() => setModalConfig(true)} title="Configurações">
            <MdSettings />
          </S.BotaoIcone>
        </S.GrupoBotoes>
      </S.BarraTopo>

      <S.Mesa>
        <S.Feltro />

        {ondas.map((o) => (
          <S.Onda
            key={o.id}
            $cor={o.cor}
            onAnimationEnd={() => setOndas((lista) => lista.filter((x) => x.id !== o.id))}
          />
        ))}

        {adversarios.map((j, i) => {
          const ehVez = emJogo && mesa.jogadorAtual === j.id;
          const alvoPendente = ehVez && acumulador > 0 && mesa.status === "jogando";
          const efeito = efeitos[j.id];
          const visiveis = Math.min(j.cartas, 8);

          return (
            <S.Assento
              key={j.id}
              data-alvo={j.id}
              style={{ left: `${lugares[i].x}%`, top: `${lugares[i].y}%` }}
              $vez={ehVez && !alvoPendente}
              $alvo={alvoPendente}
            >
              <AvatarCronometro nick={j.nick} tamanho={52} prazo={prazo} ativo={ehVez} />
              <S.NomeAssento>
                {j.host && <FaCrown title="Host" />}
                <span>{j.nick}</span>
                {mesa && (
                  <S.ContadorCartas $alerta={emJogo && j.cartas === 1} $duo={emJogo && j.cartas === 1 && j.duo}>
                    {emJogo && j.cartas === 1 && j.duo ? "DUO!" : j.cartas}
                  </S.ContadorCartas>
                )}
              </S.NomeAssento>

              {mesa && visiveis > 0 && (
                <S.MiniLeque $largura={20 + (visiveis - 1) * 9}>
                  {Array.from({ length: visiveis }).map((_, k) => (
                    <Carta
                      key={k}
                      verso
                      tamanho={22}
                      style={{ left: k * 9, transform: `rotate(${(k - (visiveis - 1) / 2) * 7}deg)` }}
                    />
                  ))}
                </S.MiniLeque>
              )}

              {efeito && (
                <S.EfeitoAssento key={efeito.chave} $tipo={efeito.tipo}>
                  {efeito.tipo === "pular" ? <MdBlock /> : efeito.tipo === "tempo" ? "⏰" : efeito.texto}
                </S.EfeitoAssento>
              )}
            </S.Assento>
          );
        })}

        {mesa && (
          <S.Centro>
            <S.Pilhas $t={tMesa}>
              <S.AnelSentido key={giros} $t={tMesa} $sentido={mesa.sentido || 1} $cor={temaTopo.claro} $girando={giros > 0}>
                <AnelDirecao sentido={mesa.sentido || 1} />
              </S.AnelSentido>

              <S.Baralho
                data-alvo="baralho"
                $t={tMesa}
                $ativo={minhaVez}
                $penalidade={minhaVez && acumulador > 0}
                onClick={handleComprar}
                title="Comprar carta"
              >
                {[2, 1, 0].map((k) => (
                  <Carta key={k} verso tamanho={tMesa} style={{ top: -k * 3, left: -k * 2 }} />
                ))}
                {minhaVez && (
                  <S.EtiquetaBaralho $penalidade={acumulador > 0}>
                    {acumulador > 0 ? `Comprar +${acumulador}` : "Comprar"}
                  </S.EtiquetaBaralho>
                )}
              </S.Baralho>

              <S.Descarte data-alvo="descarte" $t={tMesa}>
                <S.BrilhoCor $cor={temaTopo.base} />
                {pilha.map((p, i) => (
                  <S.CartaPilha key={p.id} $rot={p.rot} $topo={i === pilha.length - 1}>
                    <Carta carta={p.carta} tamanho={tMesa} />
                  </S.CartaPilha>
                ))}
                {acumulador > 0 && emJogo && <S.Acumulado key={acumulador}>+{acumulador}</S.Acumulado>}
              </S.Descarte>
            </S.Pilhas>

            {emJogo && (
              <S.StatusVez $minha={vezMinhaQualquer} $cor={corDoJogador(nomeAtual)}>
                {vezMinhaQualquer ? (
                  escolhendoCor ? "Escolha a cor!" : "Sua vez!"
                ) : (
                  <>
                    <i />
                    Vez de {nomeAtual}
                  </>
                )}
              </S.StatusVez>
            )}

            <S.Dica>
              {minhaVez && acumulador > 0
                ? `Jogue um ${cartaTopo.valor} para passar adiante ou compre ${acumulador} cartas`
                : minhaVez
                  ? "Jogue uma carta destacada ou compre do baralho"
                  : " "}
            </S.Dica>
          </S.Centro>
        )}

        {escolhendoCor && (
          <S.SeletorCor>
            <h3>Escolha a cor</h3>
            <S.Roda>
              {CORES_JOGO.map((cor, i) => (
                <S.Fatia
                  key={cor}
                  $tema={TEMAS[cor]}
                  $canto={CANTOS_RODA[i]}
                  onClick={() => handleCor(cor)}
                  aria-label={TEMAS[cor].nome}
                  title={TEMAS[cor].nome}
                />
              ))}
            </S.Roda>
            <BarraTempo ativo prazo={prazo} />
          </S.SeletorCor>
        )}

        {podeContestar && (
          <S.BotaoContestar onClick={handleContestar}>
            Contestar {nomeDe(duoPendente)}! <small>não gritou DUO</small>
          </S.BotaoContestar>
        )}

        {banner && (
          <S.Banner key={banner.id} $fundo={banner.fundo} $duracao={banner.duracao} style={banner.cor ? { color: banner.cor, textShadow: "none" } : undefined}>
            {banner.icone}
            {banner.texto}
          </S.Banner>
        )}
      </S.Mesa>

      <S.AreaJogador>
        <BarraTempo ativo={vezMinhaQualquer} prazo={prazo} />
        <Tique ativo={vezMinhaQualquer} prazo={prazo} />

        {podeGritarDuo && (
          <S.BotaoDuo onClick={handleDuo} title="Gritar DUO">
            DUO!
          </S.BotaoDuo>
        )}

        <S.LinhaJogador
          style={{ position: "relative" }}
          $vez={vezMinhaQualquer && acumulador === 0}
          $alvo={minhaVez && acumulador > 0}
        >
          <AvatarCronometro nick={meuNick} tamanho={40} prazo={prazo} ativo={vezMinhaQualquer} />
          <strong>{meuNick}</strong>
          {mesa && (
            <S.ContadorCartas $alerta={emJogo && mao.length === 1} $duo={emJogo && mao.length === 1 && euNaMesa?.duo}>
              {emJogo && mao.length === 1 && euNaMesa?.duo ? "DUO!" : mao.length}
            </S.ContadorCartas>
          )}
          {mesa && (
            <S.BotaoIcone onClick={alternarOrdem} title="Ordenar cartas" style={{ width: 32, height: 32 }}>
              <MdSort />
            </S.BotaoIcone>
          )}
          {efeitos[eu] && (
            <S.EfeitoAssento key={efeitos[eu].chave} $tipo={efeitos[eu].tipo}>
              {efeitos[eu].tipo === "pular" ? <MdBlock /> : efeitos[eu].tipo === "tempo" ? "⏰" : efeitos[eu].texto}
            </S.EfeitoAssento>
          )}
        </S.LinhaJogador>

        <S.Mao data-alvo={eu} $t={tMao}>
          {mao.map((c, i) => {
            const desvio = i - (n - 1) / 2;
            const jogavel = podeJogar(c);
            return (
              <S.SlotCarta
                key={c.uid}
                style={{
                  marginLeft: i === 0 ? 0 : margem,
                  transform: `rotate(${desvio * anguloLeque}deg) translateY(${desvio * desvio * 0.5}px)`
                }}
              >
                <Carta
                  carta={c}
                  tamanho={tMao}
                  jogavel={jogavel}
                  apagada={minhaVez && !jogavel}
                  nova={c.nova}
                  tremendo={tremendo === c.uid}
                  onClick={(e) => handleJogar(c, e)}
                  style={c.nova ? { animationDelay: `${(i % 8) * 45}ms` } : undefined}
                />
              </S.SlotCarta>
            );
          })}
        </S.Mao>
      </S.AreaJogador>

      {voos.map((v) => (
        <S.Voadora
          key={v.id}
          style={{
            left: v.x - v.tamanho / 2,
            top: v.y - v.tamanho * 0.75,
            "--dx": `${v.dx}px`,
            "--dy": `${v.dy}px`,
            "--rot": `${v.rot}deg`,
            "--s0": v.s0,
            "--s1": v.s1,
            "--dur": `${DURACAO_VOO}ms`,
            "--delay": `${v.atraso}ms`
          }}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) setVoos((lista) => lista.filter((x) => x.id !== v.id));
          }}
        >
          <Carta carta={v.carta} verso={!v.carta} tamanho={v.tamanho} />
        </S.Voadora>
      ))}

      {ganhador && <Confete quantidade={ganhador.id === eu ? 180 : 90} />}

      {/* Sala de espera */}
      <Modal aberto={!!indisponivel} titulo="Sala indisponível" largura={400}>
        <p style={{ margin: "4px 0 18px", color: "#44564a", fontWeight: 600 }}>{indisponivel}</p>
        <S.Acoes>
          <Botao onClick={sair}>Voltar ao início</Botao>
        </S.Acoes>
      </Modal>

      <Modal aberto={!mesa && !indisponivel} titulo="Sala de espera" largura={440}>
        <S.CodigoGrande onClick={copiarCodigo}>
          <small>
            <MdContentCopy /> Código da sala — clique para copiar
          </small>
          <b>{codigoSala}</b>
        </S.CodigoGrande>

        <S.ListaJogadores>
          {jogadores.map((j) => (
            <li key={j.id}>
              <AvatarCronometro nick={j.nick} tamanho={36} />
              <span>
                {j.nick}
                {j.id === eu ? " (você)" : ""}
              </span>
              {j.host && (
                <em>
                  <FaCrown /> Host
                </em>
              )}
            </li>
          ))}
        </S.ListaJogadores>

        <S.Acoes>
          {souHost ? (
            <Botao onClick={handleComecar} disabled={jogadores.length < 2 || iniciando}>
              {iniciando
                ? "Iniciando…"
                : jogadores.length < 2
                  ? "Aguardando jogadores…"
                  : `Começar partida (${jogadores.length} jogadores)`}
            </Botao>
          ) : temHost ? (
            <S.Aguardando>Aguardando o host iniciar…</S.Aguardando>
          ) : (
            <p style={{ textAlign: "center", fontWeight: 800, color: "#c62828", padding: 8 }}>
              O host saiu da sala
            </p>
          )}
          <Botao $variante="secundario" onClick={sair}>
            <MdLogout /> Sair da sala
          </Botao>
        </S.Acoes>
      </Modal>

      {/* Resultado */}
      <Modal aberto={!!ganhador && mesa?.status === "finalizado"} largura={400}>
        <S.Trofeu>
          <FaTrophy />
          <h3>{ganhador?.id === eu ? "Você venceu!" : `${ganhador?.nick} venceu!`}</h3>
          <p>{ganhador?.id === eu ? "Mandou bem! Nenhuma carta na mão." : "Fica para a próxima rodada."}</p>
        </S.Trofeu>
        <S.Acoes>
          {souHost ? (
            <Botao onClick={handleComecar} disabled={jogadores.length < 2 || iniciando}>
              {iniciando ? "Iniciando…" : jogadores.length < 2 ? "Aguardando jogadores…" : "Jogar novamente"}
            </Botao>
          ) : (
            <S.Aguardando>Aguardando o host iniciar outra partida…</S.Aguardando>
          )}
          <Botao $variante="secundario" onClick={sair}>
            <MdLogout /> Sair da sala
          </Botao>
        </S.Acoes>
      </Modal>

      {/* Configurações */}
      <Modal aberto={modalConfig} titulo="Configurações" icone={<MdSettings size={24} />} onFechar={() => setModalConfig(false)}>
        <S.CampoConfig>
          Tamanho das cartas na mão
          <div>
            <input
              type="range"
              min={60}
              max={140}
              value={config.mao}
              onChange={(e) => setConfig((c) => ({ ...c, mao: Number(e.target.value) }))}
            />
            <output>{config.mao}px</output>
          </div>
        </S.CampoConfig>

        <S.CampoConfig>
          Tamanho das cartas na mesa
          <div>
            <input
              type="range"
              min={80}
              max={170}
              value={config.mesa}
              onChange={(e) => setConfig((c) => ({ ...c, mesa: Number(e.target.value) }))}
            />
            <output>{config.mesa}px</output>
          </div>
        </S.CampoConfig>

        <S.Alternar $ligado={som} onClick={alternarSom}>
          <span>Efeitos sonoros</span>
          <span />
        </S.Alternar>

        <S.Acoes>
          <Botao $variante="perigo" onClick={sair}>
            <MdLogout /> Sair da sala
          </Botao>
        </S.Acoes>
      </Modal>
    </S.Tela>
  );
}
