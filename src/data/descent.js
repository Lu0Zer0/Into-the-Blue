import { scenes, photographs } from './scenes'

export const shots = [
  ['Into the Blue', '深蓝之境', '从座头鲸身旁出发，下潜至海面下 10,935 米。'],
  ['Twilight Zone', '暮光层', '蓝光渐暗。鹦鹉螺伸出触手，沿着气味寻找食物。'],
  ['Midnight Zone', '午夜层', '一只水母悬在海床上方，细长的触手张成了网。'],
  ['Abyssal Zone', '深渊层', '海雪落向平原。小飞象章鱼收起腕足，轻拍双鳍。'],
  ['Hadal Zone', '海沟层', '着陆器的灯光下，几尾狮子鱼聚在诱饵旁。'],
  ['Challenger Deep', '挑战者深渊', '透过潜水器的舷窗，海沟南壁在灯光里浮现。'],
].map(([english, title, line], i) => ({ english, title, line, ...photographs[i] }))

export const end = shots.length - 1
export const limit = scenes.at(-1).to
export const formatDepth = value => value.toLocaleString('en-US')
export const pressureAt = depth => (1 + depth / 10.06).toFixed(1)

// 让较浅的海层也有独立的浏览时间。半程切换画面时，仪表恰好越过海层边界。
const stops = [[0, 0], [.5, 200], [1.5, 1000], [2, 3591], [2.5, 4000], [3.5, 6000], [4, 7485], [4.5, 8200], [end, limit]]
export function depthAt(position) {
  const i = stops.findIndex(([t]) => t > position)
  if (i < 1) return i === 0 ? 0 : limit
  const [t, d] = stops[i - 1]
  const [nextT, nextD] = stops[i]
  return Math.floor(d + (nextD - d) * (position - t) / (nextT - t))
}
