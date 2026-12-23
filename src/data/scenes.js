import { films } from './films'

const commons = 'https://commons.wikimedia.org/wiki/File:'
const bySa = 'https://creativecommons.org/licenses/by-sa/4.0/'
const expedition = 'https://doi.org/10.11646/zootaxa.4358.1.7'

// 海层是模拟器的分段。照片记录和短片各自拥有独立的地点、来源与授权。
export const scenes = [
  {
    layer: '阳光层', from: 0, to: 200, file: 'moorea.jpg', film: films.whale,
    name: '座头鲸', latin: 'Megaptera novaeangliae', location: '法属波利尼西亚 · 莫雷阿岛外海',
    alt: '一头幼鲸紧贴成年座头鲸，向着透过海面的阳光游去。',
    fact: '注意左边那头小鲸的身长。幼鲸跟在母鲸身旁，和母鲸一样需要浮上海面，用头顶的呼吸孔换气。摄影师在 2024 年 10 月 10 日拍下了这一幕。',
    credit: 'Charles J. Sharp · Sharp Photography', license: 'CC BY-SA 4.0', licenseURL: bySa,
    original: commons + 'Humpback_whale_(Megaptera_novaeangliae)_and_calf_Moorea_3.jpg',
  },
  {
    layer: '暮光层', from: 200, to: 1000, file: 'nautilus.jpg', film: films.nautilus,
    name: '鹦鹉螺', latin: 'Nautilus pompilius', location: '物种特写 · 拍摄深度未标注',
    alt: '鹦鹉螺从带有褐色条纹的外壳里伸出一簇触手。',
    fact: '鹦鹉螺的身体住在最外侧的壳室里。身后一间间封闭的壳室中，气体和液体所占的比例会影响浮力。看看壳口，它的触手上看不到章鱼那样的吸盘。',
    credit: '© Hans Hillewaert', license: 'CC BY-SA 4.0', licenseURL: bySa,
    original: commons + 'Nautilus_pompilius_photo.jpg',
  },
  {
    layer: '午夜层', from: 1000, to: 4000, file: 'jelly.jpg', film: films.jelly,
    name: '深海水母', latin: 'Deep-sea jellyfish', location: '北加州外海 · 3,591 米',
    alt: '水母在海床上方漂浮，透明的细长触手从橙红色的身体向四周辐射。',
    fact: '灯光照亮了这只水母的长触手。它收缩透明的伞体，把水排向身后，借反作用力前进。点开短片，看看伞体收拢时，触手怎样跟着移动。',
    credit: 'NOAA Ocean Exploration · 2023 Shakedown + EXPRESS West Coast Exploration',
    original: 'https://oceanexplorer.noaa.gov/multimedia/jellyfish/',
  },
  {
    layer: '深渊层', from: 4000, to: 6000, file: 'dumbo.jpg', film: films.dumbo,
    name: '小飞象章鱼', latin: 'Grimpoteuthis', location: 'NOAA · Okeanos Explorer 科考影像',
    alt: '小飞象章鱼将腕足卷在一起，头部伸出两片耳朵似的鳍。',
    fact: '小飞象章鱼头部两侧像耳朵的部分其实是鳍。留意画面下方卷曲的腕足，游动时它既能拍动双鳍，也能伸展连接腕足的薄膜。',
    credit: 'NOAA Okeanos Explorer', original: commons + 'Dumbo-hires.jpg',
  },
  {
    layer: '海沟层', from: 6000, to: 10935, file: 'swirei.jpg', film: films.snailfish,
    name: '马里亚纳狮子鱼', latin: 'Pseudoliparis swirei', location: '马里亚纳海沟 · 7,485 米',
    alt: '论文图 2 展示两个水深的狮子鱼、甲板上的标本和 X 光片。首页选取了其中的鱼群。',
    fact: '首页展示论文图 2B。几尾狮子鱼围在海底的观测装置旁。图 A 记录了 6,198 米处的个体，图 C 和 D 分别是甲板上的标本和 X 光片。下方短片拍摄于阿拉斯加湾，展示它们的同科近亲。',
    credit: 'Gerringer 等 · Zootaxa 4358 (2017) · 图 2，X 光片由 Sandra Raredon 提供', license: 'CC BY 3.0',
    licenseURL: 'https://creativecommons.org/licenses/by/3.0/', original: expedition,
  },
]
export const wall = {
  name: '深渊南壁', latin: 'Challenger Deep', file: 'challenger.jpg',
  location: '挑战者深渊西池 · 约 10,800 米',
  alt: '从极限因子号的舷窗看出去，灯光照亮海沟南壁的石块和沉积物。',
  fact: '2022 年 7 月 12 日，潜水器“极限因子”号从西池沿南壁上升。驾驶员维克托·韦斯科沃透过舷窗拍下这片岩坡，估计拍摄深度约 10,800 米。模拟旅程终点的 10,935 米是 NOAA 给出的挑战者深渊近似深度。',
  credit: 'Victor Vescovo · DSV Limiting Factor', license: 'CC BY-SA 4.0', licenseURL: bySa,
  original: commons + 'Challenger_Deep_Dive_071222_by_V_Vescovo_in_DSV_Limiting_Factor_-_Southern_Wall_of_Western_Pool.jpg',
}
export const photographs = [...scenes, wall]
