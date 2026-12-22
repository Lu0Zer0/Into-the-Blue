import { films } from './films'

// 深度标尺表示海层范围，不表示画中个体的观测深度。x、y 是标记点在画面中的百分比。
export const scenes = [
  {
    film: films.whale,
    fact: '座头鲸靠肺呼吸。浮上海面时，呼出的湿热空气遇冷凝结，和喷气孔周围的水一起形成远处也能看见的雾柱。',
    layer: '阳光层', from: 0, to: 200, file: 'whale.png',
    name: '座头鲸', latin: 'Megaptera novaeangliae',
    text: '向下探索，直到海洋最深处。',
    alt: '一头座头鲸正游向海面，阳光透过波浪洒在胸鳍上。',
    x: 65, y: 52, position: '94%', credit: 'AI 生成的海洋场景示意图',
  },
  {
    film: films.nautilus,
    fact: '鹦鹉螺的软体住在最外侧的大壳室里。它身后的一间间小壳室中装着气体和液体，帮助它控制浮力。',
    layer: '暮光层', from: 200, to: 1000, file: 'nautilus.png',
    name: '鹦鹉螺', latin: 'Nautilus pompilius',
    text: '微光渐暗，螺旋的轮廓浮现。',
    alt: '幽蓝的水中，一只鹦鹉螺探出触须。',
    x: 68, y: 72, position: '70%', credit: 'AI 生成的海洋场景示意图',
  },
  {
    film: films.jelly,
    fact: '把透明的伞体收紧，水就被挤向身后，水母借着反作用力前进。图中这只水母在北加州外海的深处被记录下来。',
    layer: '午夜层', from: 1000, to: 4000, file: 'jelly.jpg',
    name: '深海水母', latin: 'Deep-sea jellyfish',
    text: '阳光止步，水母在暗处舒展。',
    alt: '深海水母在海床上方漂浮，细长的触手向四周散开。',
    x: 69, y: 61, position: '36%', photo: true,
    credit: 'NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration',
  },
  {
    film: films.dumbo,
    fact: '小飞象章鱼头部两侧像耳朵的部分其实是鳍。它可以拍动双鳍，也可以伸展连接腕足的薄膜，在海底上方移动。',
    layer: '深渊层', from: 4000, to: 6000, file: 'dumbo.jpg',
    name: '小飞象章鱼', latin: 'Grimpoteuthis',
    text: '深渊寂静，双鳍轻轻摆动。',
    alt: '小飞象章鱼张开两片形似耳朵的鳍。',
    x: 72, y: 74, position: '73%', photo: true, credit: 'NOAA Okeanos Explorer',
  },
  {
    film: films.snailfish,
    fact: '马里亚纳狮子鱼身体柔软，体表接近半透明。研究者在马里亚纳海沟约 6,900 至 8,000 米深处采集到了这一物种的标本。',
    layer: '海沟层', from: 6000, to: 11000, file: 'snailfish.png',
    name: '马里亚纳狮子鱼', latin: 'Pseudoliparis swirei',
    text: '海沟深处，仍有生命游过。',
    alt: '浅色的狮子鱼在海沟底部上方游动。',
    x: 66, y: 68, position: '79%', credit: 'AI 生成的海洋场景示意图',
  },
]
