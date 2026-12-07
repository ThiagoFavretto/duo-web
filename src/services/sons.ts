// Efeitos sonoros sintetizados com Web Audio (sem arquivos e sem música ambiente)

type Opcoes = {
  tipo?: OscillatorType;
  volume?: number;
  inicio?: number;
  ate?: number;
};

const CHAVE_SOM = "duo-som";

let contexto: AudioContext | null = null;
let mestre: GainNode | null = null;

export function somAtivo() {
  return localStorage.getItem(CHAVE_SOM) !== "off";
}

export function definirSom(ativo: boolean) {
  localStorage.setItem(CHAVE_SOM, ativo ? "on" : "off");
}

function audio() {
  if (!contexto) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    contexto = new AC();
    mestre = contexto.createGain();
    mestre.gain.value = 0.6;
    mestre.connect(contexto.destination);
  }
  if (contexto.state === "suspended") contexto.resume();
  return contexto;
}

// O navegador só libera áudio depois de um gesto do usuário
export function destravarAudio() {
  audio();
}

function tom(freq: number, duracao: number, { tipo = "sine", volume = 0.25, inicio = 0, ate }: Opcoes = {}) {
  const c = audio();
  if (!c || !mestre) return;

  const t = c.currentTime + inicio;
  const osc = c.createOscillator();
  const ganho = c.createGain();

  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t);
  if (ate) osc.frequency.exponentialRampToValueAtTime(ate, t + duracao);

  ganho.gain.setValueAtTime(0.0001, t);
  ganho.gain.exponentialRampToValueAtTime(volume, t + 0.012);
  ganho.gain.exponentialRampToValueAtTime(0.0001, t + duracao);

  osc.connect(ganho).connect(mestre);
  osc.start(t);
  osc.stop(t + duracao + 0.05);
}

function ruido(duracao: number, { volume = 0.3, inicio = 0, freq = 2000 }: { volume?: number; inicio?: number; freq?: number } = {}) {
  const c = audio();
  if (!c || !mestre) return;

  const t = c.currentTime + inicio;
  const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * duracao), c.sampleRate);
  const dados = buffer.getChannelData(0);
  for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;

  const fonte = c.createBufferSource();
  fonte.buffer = buffer;

  const filtro = c.createBiquadFilter();
  filtro.type = "bandpass";
  filtro.frequency.value = freq;
  filtro.Q.value = 0.8;

  const ganho = c.createGain();
  ganho.gain.setValueAtTime(volume, t);
  ganho.gain.exponentialRampToValueAtTime(0.0001, t + duracao);

  fonte.connect(filtro).connect(ganho).connect(mestre);
  fonte.start(t);
  fonte.stop(t + duracao + 0.02);
}

const efeitos = {
  // carta batendo na mesa
  jogar() {
    ruido(0.09, { freq: 3200, volume: 0.35 });
    tom(420, 0.09, { tipo: "triangle", volume: 0.12, ate: 180 });
  },
  // cartas deslizando do baralho
  comprar(quantidade = 1) {
    const n = Math.min(quantidade, 8);
    for (let i = 0; i < n; i++) ruido(0.07, { freq: 1400, volume: 0.25, inicio: i * 0.09 });
  },
  embaralhar() {
    for (let i = 0; i < 10; i++) ruido(0.05, { freq: 1800 + Math.random() * 800, volume: 0.18, inicio: i * 0.045 });
  },
  pular() {
    tom(240, 0.12, { tipo: "square", volume: 0.12 });
    tom(160, 0.22, { tipo: "square", volume: 0.12, inicio: 0.11 });
  },
  inverter() {
    tom(300, 0.22, { tipo: "sine", volume: 0.2, ate: 900 });
    tom(900, 0.22, { tipo: "sine", volume: 0.2, ate: 300, inicio: 0.2 });
  },
  // +2 / +4: alarme ascendente
  mais() {
    tom(440, 0.1, { tipo: "sawtooth", volume: 0.1 });
    tom(587, 0.1, { tipo: "sawtooth", volume: 0.1, inicio: 0.1 });
    tom(880, 0.22, { tipo: "sawtooth", volume: 0.12, inicio: 0.2 });
  },
  vez() {
    tom(880, 0.14, { volume: 0.22 });
    tom(1320, 0.3, { volume: 0.2, inicio: 0.12 });
  },
  tick() {
    tom(1100, 0.05, { tipo: "square", volume: 0.07 });
  },
  tempo() {
    tom(420, 0.45, { tipo: "sawtooth", volume: 0.12, ate: 120 });
  },
  cor() {
    [523, 659, 784].forEach((f, i) => tom(f, 0.16, { tipo: "triangle", volume: 0.18, inicio: i * 0.06 }));
  },
  vitoria() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
      tom(f, i === 5 ? 0.6 : 0.16, { tipo: "triangle", volume: 0.22, inicio: i * 0.13 })
    );
  },
  derrota() {
    [392, 330, 262].forEach((f, i) => tom(f, 0.3, { tipo: "triangle", volume: 0.18, inicio: i * 0.2 }));
  },
  entrar() {
    tom(660, 0.1, { volume: 0.18 });
    tom(990, 0.16, { volume: 0.18, inicio: 0.08 });
  },
  sair() {
    tom(660, 0.12, { volume: 0.15, ate: 330 });
  },
  // grito de DUO: dois acordes rápidos e brilhantes
  duo() {
    [784, 988, 1175].forEach((f) => tom(f, 0.14, { tipo: "triangle", volume: 0.16 }));
    [988, 1245, 1480].forEach((f) => tom(f, 0.32, { tipo: "triangle", volume: 0.16, inicio: 0.15 }));
  },
  // contestação: buzina grave
  contestar() {
    tom(330, 0.16, { tipo: "sawtooth", volume: 0.14 });
    tom(220, 0.38, { tipo: "sawtooth", volume: 0.14, inicio: 0.15 });
  },
  erro() {
    tom(180, 0.16, { tipo: "square", volume: 0.08 });
  },
  clique() {
    tom(700, 0.04, { tipo: "triangle", volume: 0.1 });
  }
};

export type Som = keyof typeof efeitos;

export function tocar(som: Som, ...args: any[]) {
  if (!somAtivo()) return;
  try {
    (efeitos[som] as (...a: any[]) => void)(...args);
  } catch {
    // áudio indisponível: ignora
  }
}
