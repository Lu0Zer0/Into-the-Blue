// 深度标尺表示海层范围，不表示画中个体的观测深度。x、y 是标记点在画面中的百分比。
export const scenes = [
  {
    layer: '阳光层', from: 0, to: 200, file: 'whale.png',
    name: '座头鲸', latin: 'Megaptera novaeangliae',
    text: '向下探索，直到海洋最深处。',
    alt: '一头座头鲸正游向海面，阳光透过波浪洒在胸鳍上。',
    x: 65, y: 52, position: '94%', credit: 'AI 生成的海洋场景示意图',
  },
  {
    layer: '暮光层', from: 200, to: 1000, file: 'nautilus.png',
    name: '鹦鹉螺', latin: 'Nautilus pompilius',
    text: '微光渐暗，螺旋的轮廓浮现。',
    alt: '幽蓝的水中，一只鹦鹉螺探出触须。',
    x: 68, y: 72, position: '70%', credit: 'AI 生成的海洋场景示意图',
  },
  {
    layer: '午夜层', from: 1000, to: 4000, file: 'jelly.jpg',
    name: '深海水母', latin: 'Deep-sea jellyfish',
    text: '阳光止步，水母在暗处舒展。',
    alt: '深海水母在海床上方漂浮，细长的触手向四周散开。',
    x: 69, y: 61, position: '36%', photo: true,
    credit: 'NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration',
  },
  {
    layer: '深渊层', from: 4000, to: 6000, file: 'dumbo.jpg',
    name: '小飞象章鱼', latin: 'Grimpoteuthis',
    text: '深渊寂静，双鳍轻轻摆动。',
    alt: '小飞象章鱼张开两片形似耳朵的鳍。',
    x: 72, y: 74, position: '73%', photo: true, credit: 'NOAA Okeanos Explorer',
  },
  {
    layer: '海沟层', from: 6000, to: 11000, file: 'snailfish.png',
    name: '马里亚纳狮子鱼', latin: 'Pseudoliparis swirei',
    text: '海沟深处，仍有生命游过。',
    alt: '浅色的狮子鱼在海沟底部上方游动。',
    x: 66, y: 68, position: '79%', credit: 'AI 生成的海洋场景示意图',
  },
]
