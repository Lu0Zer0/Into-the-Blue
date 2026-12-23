const noaa = 'https://oceanexplorer.noaa.gov/multimedia/'
const blue = 'NOAA Ocean Exploration, 2025 Beyond the Blue'

export const entries = [
  {
    id: 'sea-cucumber', alt: '灯下通体泛红的游泳海参，身体两侧展开薄膜',
    location: '墨西哥湾', year: '2017', category: '生物观察',
    title: '海参也会游泳？', lead: '在约 2,060 米深的泥火山附近，一只红色海参离开了海底。',
    paragraphs: [
      '把目光从海底挪到水中。灯光里，这只海参的一端展开一圈薄膜，透明的身体中间有一团颜色更深的组织。它正在海床上方游动。',
      '这种海参的学名是 Enypniastes eximia。它会落回海底，用口部周围的触手把沉积物送入口中，从中获取有机物。吃完一处，再靠身体边缘的薄膜划水，去寻找下一片觅食地。',
      '海参和海星、海胆同属棘皮动物。它们的近亲常常紧贴海床，这只海参却把海床上方的水也变成了活动空间。下次看到一团飘动的透明薄膜，不妨找一找它下方有没有伸出来的触手。',
    ],
    source: noaa + 'sea-cucumber/', credit: 'NOAA Ocean Exploration, Gulf of Mexico 2017',
  },
  {
    id: 'coral-garden', alt: '深海陡坎上形状各异的珊瑚群落',
    location: '太平洋', year: '2025', category: '海底生态',
    title: '见不到阳光的珊瑚花园', lead: '在海底陡坎的顶部，珊瑚把密密的枝条伸向水流。',
    paragraphs: [
      '2025 年，NOAA 在一次遥控潜水器测试航次的第八潜中，拍下了这片珊瑚花园。仔细看岩壁边缘，几种不同形态的珊瑚挤在同一块凸起的地形上。',
      '珊瑚是一类动物。许多浅水造礁珊瑚能从体内共生藻的光合作用中获得营养。生活在黑暗中的深海珊瑚则要自己捕食，伸出触手，拦下经过的浮游动物和其他食物颗粒。',
      '在陡坎顶部，流动的海水能带来食物。珊瑚枝条之间的小小缝隙，又为鱼类和无脊椎动物提供了躲藏的地方。这片看似静止的花园，时刻都在和水流交换着物质。',
    ],
    source: noaa + 'coral-garden/', credit: blue,
  },
  {
    id: 'rov', alt: '遥控潜水器在黑暗中用探照灯照亮沉船',
    location: '西北夏威夷群岛', year: '2025', category: '探测现场',
    title: '谁在给深潜器拍照？', lead: '当一台潜水器出现在画面中央，另一台摄影机藏在哪里？',
    paragraphs: [
      '2025 年 4 月 19 日，遥控潜水器 Deep Discoverer 正在拍摄“约克城”号航母残骸。画面里，我们却能清楚地看见潜水器本身，以及探照灯在船体上照出的亮斑。',
      '答案在它上方。NOAA 的这套双体系统还有一台叫 Seirios 的相机平台。它通过主缆连着海面上的科考船，再用一段较短的缆绳连接下方的 Deep Discoverer。两台设备各有一套灯光和摄影系统。',
      '下方的镜头可以靠近船体记录细节，上方的广角镜头则帮助驾驶员判断距离，避开障碍。把两种视角放在一起，研究人员就能把一处局部特征放回沉船的整体结构中。',
    ],
    source: noaa + 'deep-discoverer-imaging-yorktown-wreck/', credit: blue,
  },
  {
    id: 'anemone', alt: '潜水器舷窗外的泥质海底上，一只有柄海葵伸向水中',
    location: '挑战者深渊', year: '2022', category: '舷窗观察',
    title: '舷窗外的一株“花”', lead: '灯光扫过沉积物。一根细柄从海床上伸出来，顶端长着一圈触手。',
    paragraphs: [
      '沿着照片下方那道黑色的弧线向上看。那是潜水器的舷窗边缘，窗外的海底散布着小块碎屑。画面中央偏右，一只海葵从浅色的海床上探出身体。',
      '2022 年 7 月 12 日，道恩·赖特和维克托·韦斯科沃乘“极限因子”号下潜到挑战者深渊。韦斯科沃拍下了这只有柄海葵。同一潜次，他还拍到了首页最后一幕中的海沟南壁。',
      '在这样深的海底，阳光早已消失。看似花瓣的一圈结构是海葵捕食用的触手。照片能让我们辨认它的形态，却没有附上拍摄这一刻的具体深度。想知道它离海面有多远，还需要查对潜水器同步记录的时间和压力。',
    ],
    source: 'https://commons.wikimedia.org/wiki/File:Stalked_Anenome_on_Challenger_Deep_Dive_Dr_Dawn_Wright_and_Pilot_Victor_Vescovo_071222.jpg',
    credit: 'Victor Vescovo · DSV Limiting Factor · CC0 1.0',
  },
]
