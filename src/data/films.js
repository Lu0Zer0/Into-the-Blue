// 每个短片的 MP4 和预览帧使用同一文件名。拍摄地点与首页示意海层分开记录。
const commons = 'https://commons.wikimedia.org/wiki/File:'
const noaa = 'https://oceanexplorer.noaa.gov/multimedia/'
export const films = {
  whale: {
    file: 'singing-whale', title: '座头鲸的歌声', place: '汤加 · 瓦瓦乌群岛', duration: '01:00',
    note: '水面像一面晃动的镜子。留意这头年轻座头鲸的头部和倒影，再听一听水下时高时低的长音。',
    credit: 'Sylke Rohrlach · 2014', license: '4.0', sound: true,
    sources: [{ label: '原片', url: commons + 'Humpbackwhale_singing.webm' }],
  },
  nautilus: {
    file: 'nautilus', title: '鹦鹉螺的螺旋之家', place: '慕尼黑与北京 · 水族馆', duration: '00:14',
    note: '把目光放在壳口伸出的一簇触手上。前后两段分别拍摄于慕尼黑和北京，可以从两个角度看清螺壳与软体的位置。',
    credit: 'Ogmios · 2009 / Shizhao · 2007', license: '3.0',
    sources: [
      { label: '慕尼黑原片', url: commons + 'Nautiloiden_im_Sealife,_M%C3%BCnchen.ogv' },
      { label: '北京原片', url: commons + 'Nautilus.ogv' },
    ],
  },
  jelly: {
    file: 'beautiful-jelly', title: '水母的透明伞', place: '北加州外海 · 3,591 米', duration: '00:30',
    note: '深潜器的灯光勾勒出透明的伞缘。先看伞体怎样收缩，再看周围细长的触手如何跟着水流摆动。',
    credit: 'NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration',
    sources: [{ label: '原片', url: noaa + 'okeanos-explorations-express-ex2301-gallery-media-ex2301-dive03-jelly/' }],
  },
  dumbo: {
    file: 'dumbo', title: '随流而行的小飞象', place: '佛罗里达 · 基韦斯特外海', duration: '00:41',
    note: '在强劲的海流中，一个圆滚滚的身影靠近海床。特写里，小飞象章鱼的两片鳍紧贴着身体，像是把耳朵收了起来。',
    credit: 'NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration',
    sources: [{ label: '原片', url: noaa + 'video-shorts-ex1907-dumbo1/' }],
  },
  snailfish: {
    file: 'alaska', title: '狮子鱼的海山栖地', place: '阿拉斯加湾 · 1,365 米', duration: '00:39',
    note: '镜头跟随一尾狮子鱼游过丹森海山的岩石。它是马里亚纳狮子鱼的同科近亲。海沟层的鱼群照片和这段影像拍摄于不同海域。',
    credit: 'NOAA Ocean Exploration, Seascape Alaska · 2023',
    sources: [{ label: '原片', url: noaa + 'deep-sea-snailfish/' }],
  },
}
