// Gera as imagens dos produtos (SVG) e os ícones do PWA (PNG).
// Uso: npm run assets
import { writeFileSync, mkdirSync } from 'node:fs'
import { deflateSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')

// ---------- Ilustrações dos ternos ----------
const ternos = [
  { id: 1, cor: '#1f2f55', gravata: '#8a2c35' },
  { id: 2, cor: '#4a4e57', gravata: '#2b4a7a' },
  { id: 3, cor: '#1b1b1f', gravata: '#5a5f6b' },
  { id: 4, cor: '#33363d', gravata: '#7a1f2a', listras: true },
  { id: 5, cor: '#9ea3ab', gravata: '#1f2f55' },
  { id: 6, cor: '#2747a8', gravata: '#c9a227' },
  { id: 7, cor: '#1d4f5c', gravata: '#d8c7a4', colete: true },
  { id: 8, cor: '#6b1f2e', gravata: '#d9d2c5' },
  { id: 9, cor: '#151518', gravata: '#151518', smoking: true },
  { id: 10, cor: '#18213a', gravata: '#0f0f12', smoking: true },
  { id: 11, cor: '#cdb995', gravata: '#5c7a99', fundo: '#f3efe6' },
  { id: 12, cor: '#5f6a3d', gravata: '#c9b78f' },
]

function svgTerno({ cor, gravata, listras, colete, smoking, fundo = '#efeae1' }) {
  const lapelaCor = smoking ? '#050506' : 'rgba(0,0,0,0.22)'
  const padrao = listras
    ? `<pattern id="riscas" width="14" height="14" patternUnits="userSpaceOnUse">
         <rect width="14" height="14" fill="${cor}"/>
         <line x1="7" y1="0" x2="7" y2="14" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
       </pattern>`
    : ''
  const tecido = listras ? 'url(#riscas)' : cor

  const gravataSvg = smoking
    ? `<path d="M182 112 L200 120 L218 112 L218 132 L200 124 L182 132 Z" fill="${gravata}"/>
       <rect x="195" y="117" width="10" height="10" rx="2" fill="${gravata}"/>`
    : `<path d="M193 104 L207 104 L204 118 L196 118 Z" fill="${gravata}"/>
       <path d="M196 118 L204 118 L212 228 L200 244 L188 228 Z" fill="${gravata}"/>
       <path d="M196 118 L204 118 L212 228 L200 244 Z" fill="rgba(0,0,0,0.12)"/>`

  const coleteSvg = colete
    ? `<path d="M178 150 L200 250 L222 150 L232 270 L200 290 L168 270 Z" fill="${cor}"/>
       <path d="M178 150 L200 250 L222 150 L232 270 L200 290 L168 270 Z" fill="rgba(0,0,0,0.15)"/>
       <circle cx="200" cy="262" r="3" fill="#d8c7a4"/>`
    : ''

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" role="img">
  <defs>
    ${padrao}
    <linearGradient id="fundo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${fundo}"/>
      <stop offset="1" stop-color="#ddd5c7"/>
    </linearGradient>
    <linearGradient id="luz" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.10"/>
      <stop offset="0.5" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.18"/>
    </linearGradient>
  </defs>
  <rect width="400" height="500" fill="url(#fundo)"/>
  <ellipse cx="200" cy="462" rx="150" ry="14" fill="rgba(0,0,0,0.12)"/>
  <!-- cabide -->
  <path d="M200 40 q0 -14 12 -14 q12 0 12 12 q0 10 -12 16 L200 62" fill="none" stroke="#8b8478" stroke-width="5" stroke-linecap="round"/>
  <path d="M200 62 L120 104 L280 104 Z" fill="none" stroke="#8b8478" stroke-width="5" stroke-linejoin="round"/>
  <!-- mangas -->
  <path d="M112 112 L72 150 L58 402 L100 408 L118 210 Z" fill="${tecido}"/>
  <path d="M288 112 L328 150 L342 402 L300 408 L282 210 Z" fill="${tecido}"/>
  <path d="M112 112 L72 150 L58 402 L100 408 L118 210 Z" fill="rgba(0,0,0,0.12)"/>
  <rect x="58" y="380" width="42" height="26" fill="rgba(255,255,255,0.08)"/>
  <rect x="300" y="380" width="42" height="26" fill="rgba(255,255,255,0.08)"/>
  <!-- camisa -->
  <path d="M170 92 L230 92 L214 250 L186 250 Z" fill="#f8f7f3"/>
  <path d="M170 92 L200 120 L186 128 Z M230 92 L200 120 L214 128 Z" fill="#e6e3dc"/>
  ${gravataSvg}
  ${coleteSvg}
  <!-- corpo do paletó -->
  <path d="M112 112 L172 92 L200 250 L228 92 L288 112 L302 448 L206 448 L200 250 L194 448 L98 448 Z" fill="${tecido}"/>
  <path d="M112 112 L172 92 L200 250 L228 92 L288 112 L302 448 L206 448 L200 250 L194 448 L98 448 Z" fill="url(#luz)"/>
  <path d="M200 250 L206 448 L194 448 Z" fill="rgba(0,0,0,0.25)"/>
  <!-- lapelas -->
  <path d="M172 92 L200 252 L150 172 L162 146 L148 134 Z" fill="${lapelaCor}"/>
  <path d="M228 92 L200 252 L250 172 L238 146 L252 134 Z" fill="${lapelaCor}"/>
  <!-- botões -->
  <circle cx="205" cy="290" r="5" fill="#111" opacity="0.7"/>
  ${smoking ? '' : '<circle cx="205" cy="335" r="5" fill="#111" opacity="0.7"/>'}
  <!-- bolsos -->
  <rect x="122" y="340" width="52" height="6" rx="2" fill="rgba(0,0,0,0.28)"/>
  <rect x="226" y="340" width="52" height="6" rx="2" fill="rgba(0,0,0,0.28)"/>
  <rect x="236" y="196" width="40" height="5" rx="2" fill="rgba(0,0,0,0.28)"/>
  <path d="M242 197 L252 182 L262 186 L270 197 Z" fill="#f8f7f3"/>
</svg>
`
}

mkdirSync(join(raiz, 'produtos'), { recursive: true })
for (const terno of ternos) {
  writeFileSync(join(raiz, 'produtos', `terno-${terno.id}.svg`), svgTerno(terno))
}

// ---------- Ícones (PNG gerado "na mão", sem dependências) ----------
const AZUL = [28, 35, 51]
const DOURADO = [196, 160, 98]

// Lapelas em "V" (coordenadas de 0 a 1)
const lapelaEsq = [[0.27, 0.24], [0.42, 0.24], [0.5, 0.56], [0.5, 0.78], [0.34, 0.5], [0.4, 0.42]]
const lapelaDir = lapelaEsq.map(([x, y]) => [1 - x, y])

function dentroDoPoligono(x, y, poligono) {
  let dentro = false
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i++) {
    const [xi, yi] = poligono[i]
    const [xj, yj] = poligono[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro
  }
  return dentro
}

const tabelaCrc = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = tabelaCrc[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function bloco(tipo, dados) {
  const tamanho = Buffer.alloc(4)
  tamanho.writeUInt32BE(dados.length)
  const corpo = Buffer.concat([Buffer.from(tipo), dados])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(corpo))
  return Buffer.concat([tamanho, corpo, crc])
}

function gerarIcone(tamanho, { escala = 1, arredondado = true } = {}) {
  const amostras = 4 // antialiasing simples
  const linhas = []
  const raio = tamanho * 0.18

  for (let y = 0; y < tamanho; y++) {
    const linha = Buffer.alloc(1 + tamanho * 4)
    for (let x = 0; x < tamanho; x++) {
      let fundo = 0
      let ouro = 0
      for (let sy = 0; sy < amostras; sy++) {
        for (let sx = 0; sx < amostras; sx++) {
          const px = x + (sx + 0.5) / amostras
          const py = y + (sy + 0.5) / amostras
          // cantos arredondados
          const cx = Math.min(Math.max(px, raio), tamanho - raio)
          const cy = Math.min(Math.max(py, raio), tamanho - raio)
          const noFundo = !arredondado || (px - cx) ** 2 + (py - cy) ** 2 <= raio ** 2
          if (!noFundo) continue
          fundo++
          const u = (px / tamanho - 0.5) / escala + 0.5
          const v = (py / tamanho - 0.5) / escala + 0.5
          if (dentroDoPoligono(u, v, lapelaEsq) || dentroDoPoligono(u, v, lapelaDir)) ouro++
        }
      }
      const total = amostras * amostras
      const t = fundo ? ouro / fundo : 0
      const i = 1 + x * 4
      linha[i] = Math.round(AZUL[0] * (1 - t) + DOURADO[0] * t)
      linha[i + 1] = Math.round(AZUL[1] * (1 - t) + DOURADO[1] * t)
      linha[i + 2] = Math.round(AZUL[2] * (1 - t) + DOURADO[2] * t)
      linha[i + 3] = Math.round((fundo / total) * 255)
    }
    linhas.push(linha)
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(tamanho, 0)
  ihdr.writeUInt32BE(tamanho, 4)
  ihdr[8] = 8 // profundidade
  ihdr[9] = 6 // RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    bloco('IHDR', ihdr),
    bloco('IDAT', deflateSync(Buffer.concat(linhas))),
    bloco('IEND', Buffer.alloc(0)),
  ])
}

mkdirSync(join(raiz, 'icons'), { recursive: true })
writeFileSync(join(raiz, 'icons', 'icon-192.png'), gerarIcone(192))
writeFileSync(join(raiz, 'icons', 'icon-512.png'), gerarIcone(512))
writeFileSync(join(raiz, 'icons', 'maskable-512.png'), gerarIcone(512, { escala: 0.75, arredondado: false }))
writeFileSync(join(raiz, 'apple-touch-icon.png'), gerarIcone(180, { arredondado: false }))

const pontos = (p) => p.map(([x, y]) => `${x * 64},${y * 64}`).join(' ')
writeFileSync(
  join(raiz, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="rgb(${AZUL})"/>
  <polygon points="${pontos(lapelaEsq)}" fill="rgb(${DOURADO})"/>
  <polygon points="${pontos(lapelaDir)}" fill="rgb(${DOURADO})"/>
</svg>
`,
)

console.log('Assets gerados em /public')
