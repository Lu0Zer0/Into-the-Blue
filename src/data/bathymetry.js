// NOAA ETOPO 2022，向东、向南各每 15 角秒一个像元。数据范围和转换步骤见 docs/credits.md。
export const width = 576
export const height = 324
let grid
// 独立加载地形数据。内嵌为模块也让压缩包中的离线预览能直接读取。
export async function loadGrid() {
  if (grid) return
  const { default: dataURI } = await import('./challenger.bin?inline&url')
  const bytes = Uint8Array.from(atob(dataURI.split(',')[1]), v => v.charCodeAt(0))
  if (bytes.length !== width * height * 2) throw new Error('海底地形数据不完整')
  grid = new DataView(bytes.buffer)
}
const clamp = (v, n) => Math.max(0, Math.min(n - 1, v))
export function depth(x, y) {
  const index = clamp(y, height) * width + clamp(x, width)
  return grid.getUint16(index * 2, true)
}
export const longitude = x => (141 + (x + .5) / 240).toFixed(3)
export const latitude = y => (11.9 - (y + .5) / 240).toFixed(3)

// 用深度定色，用相邻格点的坡向定明暗。细线为相隔 500 米的等深线。
const stops = [
  [0, 218, 249, 213], [2900, 131, 225, 203], [4400, 49, 186, 184], [5800, 13, 130, 160],
  [7300, 9, 81, 125], [9200, 6, 37, 78], [11000, 2, 11, 37],
]
export function relief(canvas) {
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(width, height)
  for (let y = 0; y < height; ++y) {
    for (let x = 0; x < width; ++x) {
      const z = depth(x, y)
      const dx = (depth(x + 1, y) - depth(x - 1, y)) / 250
      const dy = (depth(x, y + 1) - depth(x, y - 1)) / 250
      const slope = (dx + dy + .3) / Math.hypot(dx, dy, 1)
      const edge = Math.floor(z / 500)
      const contour = Math.floor(depth(x - 1, y) / 500) !== edge || Math.floor(depth(x, y - 1) / 500) !== edge
      const light = .92 - .46 * slope
      const i = stops.findIndex(([v]) => v >= z)
      const a = stops[i - 1], b = stops[i]
      const t = (z - a[0]) / (b[0] - a[0])
      const offset = (y * width + x) * 4
      for (let c = 0; c < 3; c++) {
        const color = a[c + 1] * (1 - t) + b[c + 1] * t
        image.data[offset + c] = color * light + (contour ? 21 : 0)
      }
      image.data[offset + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
}
