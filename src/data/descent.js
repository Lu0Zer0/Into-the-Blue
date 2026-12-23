import { scenes } from './scenes'

// 分镜插画与原始观察照片分开，点击标记仍可查看照片和真实出处。
export const shots = [
  {
    file: 'whale.png', english: 'Into the Blue', title: '深蓝之境',
    line: '穿过五个海层，潜入海面下 10,935 米。',
    x: 64, y: 53, focus: '90%',
  },
  {
    file: 'nautilus.png', english: 'Twilight Zone', title: '暮光层',
    line: '微光只剩下蓝色。鹦鹉螺探出触须，感知水流。',
    x: 66, y: 67, focus: '78%',
  },
  {
    file: 'midnight.png', english: 'Midnight Zone', title: '午夜层',
    line: '阳光止步于此。水母收拢伞缘，游过长夜。',
    x: 67, y: 56, focus: '96%',
  },
  {
    file: 'abyss.png', english: 'Abyssal Zone', title: '深渊层',
    line: '海雪缓缓落向平原。小飞象章鱼轻拍双鳍。',
    x: 66, y: 68, focus: '79%',
  },
  {
    file: 'snailfish.png', english: 'Hadal Zone', title: '海沟层',
    line: '海床向下折去。柔软的狮子鱼在高压中游动。',
    x: 63, y: 67, focus: '70%',
  },
  {
    file: 'challenger.png', english: 'Challenger Deep', title: '挑战者深渊',
    line: '马里亚纳海沟。探照灯下，海底终于出现。',
    focus: '62%',
  },
]
export const end = shots.length - 1
export const limit = scenes.at(-1).to
export const formatDepth = value => value.toLocaleString('en-US')
export const pressureAt = depth => (1 + depth / 10.06).toFixed(1)

// 让较浅的海层也有独立的浏览时间。半程切换画面时，仪表恰好越过海层边界。
const stops = [[0, 0], [.5, 200], [1.5, 1000], [2.5, 4000], [3.5, 6000], [4.5, 8200], [end, limit]]
export function depthAt(position) {
  const i = stops.findIndex(([t]) => t > position)
  if (i < 1) return i === 0 ? 0 : limit
  const [t, d] = stops[i - 1]
  const [nextT, nextD] = stops[i]
  return Math.floor(d + (nextD - d) * (position - t) / (nextT - t))
}
