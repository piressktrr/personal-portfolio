let contexto: AudioContext | null = null

/** Bem baixo de propósito: 10% do volume (DESIGN.md, "Movimento e som"). */
const VOLUME = 0.1

function tique(audio: AudioContext, quando: number, frequencia: number) {
  const oscilador = audio.createOscillator()
  const ganho = audio.createGain()
  oscilador.type = 'triangle'
  oscilador.frequency.setValueAtTime(frequencia, quando)
  oscilador.frequency.exponentialRampToValueAtTime(frequencia / 2, quando + 0.03)
  ganho.gain.setValueAtTime(VOLUME, quando)
  ganho.gain.exponentialRampToValueAtTime(0.0001, quando + 0.04)
  oscilador.connect(ganho).connect(audio.destination)
  oscilador.start(quando)
  oscilador.stop(quando + 0.05)
}

/** `clique`: um tique curto e grave. `interruptor`: dois tiques secos, para ligar/desligar a técnica da demo. */
export function tocar(som: 'clique' | 'interruptor') {
  if (!('AudioContext' in window)) return
  contexto ??= new AudioContext()
  const audio = contexto
  void audio
    .resume()
    .then(() => {
      const agora = audio.currentTime
      if (som === 'clique') return tique(audio, agora, 180)
      tique(audio, agora, 240)
      tique(audio, agora + 0.07, 200)
    })
    .catch(() => {})
}
