import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdAdd, MdLogin } from "react-icons/md";

import * as S from "./styles";
import { Carta } from "../../components/Carta";
import { Botao } from "../../components/Modal";
import { criarService, entrarService } from "../../services/loginService";
import { destravarAudio, tocar } from "../../services/sons";

const CARTAS_LOGO = [
  { carta: { cor: "#0956BF", valor: "7" }, rot: -24, x: -86 },
  { carta: { cor: "#379711", valor: "inverter" }, rot: -8, x: -34 },
  { carta: { cor: "#ECD407", valor: "+2" }, rot: 8, x: 18 },
  { carta: { cor: "#000", valor: "coringa" }, rot: 24, x: 70 }
];

export function Login() {
  const [nick, setNick] = useState(() => sessionStorage.getItem("nick") || "");
  const [codigoSala, setCodigoSala] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingEntrar, setLoadingEntrar] = useState(false);
  const navigate = useNavigate();

  const nickValido = nick.trim().length > 0;
  const codigoValido = codigoSala.trim().length === 5;

  function entrarNaSala(data, criar) {
    sessionStorage.setItem("codigoJogador", data.codigoJogador);
    sessionStorage.setItem("nick", nick.trim());
    tocar("entrar");
    navigate(`/sala/${data.codigoSala}`, { state: { criar } });
  }

  async function handleCriarSala() {
    if (!nickValido || loading) return;
    destravarAudio();
    try {
      setLoading(true);
      entrarNaSala(await criarService(nick.trim()), true);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleEntrar(e) {
    e?.preventDefault();
    if (!nickValido || !codigoValido || loadingEntrar) return;
    destravarAudio();
    try {
      setLoadingEntrar(true);
      entrarNaSala(await entrarService(nick.trim(), codigoSala.trim()), false);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadingEntrar(false);
    }
  }

  return (
    <S.Container>
      <S.Conteudo>
        <S.Logo aria-hidden>
          {CARTAS_LOGO.map(({ carta, rot, x }) => (
            <Carta
              key={carta.valor}
              carta={carta}
              tamanho={86}
              style={{ marginLeft: x - 43, transform: `rotate(${rot}deg)` }}
            />
          ))}
          <S.Titulo>DUO</S.Titulo>
        </S.Logo>

        <S.Subtitulo>Crie uma sala, chame os amigos e seja o primeiro a zerar a mão.</S.Subtitulo>

        <S.Painel>
          <S.Rotulo htmlFor="nick">Seu nick</S.Rotulo>
          <S.Campo
            id="nick"
            placeholder="Como você quer ser chamado?"
            maxLength={25}
            value={nick}
            autoFocus
            onChange={(e) => setNick(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (codigoValido ? handleEntrar() : handleCriarSala())}
          />

          <S.Bloco $desativado={!nickValido}>
            <Botao onClick={handleCriarSala} disabled={!nickValido || loading}>
              <MdAdd size={22} /> {loading ? "Criando…" : "Criar sala"}
            </Botao>
          </S.Bloco>

          <S.Divisor>ou entre numa sala</S.Divisor>

          <S.Bloco as="form" $desativado={!nickValido} onSubmit={handleEntrar} style={{ marginTop: 0 }}>
            <S.Linha>
              <S.CampoCodigo
                placeholder="Código da sala"
                aria-label="Código da sala"
                maxLength={5}
                value={codigoSala}
                onChange={(e) => setCodigoSala(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
              />
              <Botao
                type="submit"
                $variante="secundario"
                disabled={!codigoValido || loadingEntrar}
                style={{ width: "auto", height: 52 }}
              >
                <MdLogin size={20} /> {loadingEntrar ? "Entrando…" : "Entrar"}
              </Botao>
            </S.Linha>
          </S.Bloco>
        </S.Painel>

        <S.Rodape>A partir de 2 jogadores · 10 segundos por jogada</S.Rodape>
      </S.Conteudo>
    </S.Container>
  );
}
