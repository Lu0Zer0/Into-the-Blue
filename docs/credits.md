# 影像、声音与数据来源

六个下潜场景均使用实拍照片。它们来自不同时间、海域和设备。仪表显示模拟深度，确切的拍摄深度以照片说明为准。网页用 CSS 取景、渐变和遮罩衔接画面。海雪、实验中的潜水器和水压仪表是程序绘制的示意效果。打开相册可查阅未叠加网页特效的照片。

## 首页实拍照片

以下文件位于 `public/images/`。缩略版取自原图站点，论文图保留完整排版。来源页面可查看原始元数据。

| 文件 | 照片与署名 | 许可和说明 |
| --- | --- | --- |
| moorea.jpg、moorea-small.jpg | [莫雷阿岛外海的座头鲸母子](https://commons.wikimedia.org/wiki/File:Humpback_whale_(Megaptera_novaeangliae)_and_calf_Moorea_3.jpg)，Charles J. Sharp，Sharp Photography，2024-10-10 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，使用 3840 和 1280 像素宽版本 |
| nautilus.jpg | [鹦鹉螺](https://commons.wikimedia.org/wiki/File:Nautilus_pompilius_photo.jpg)，© Hans Hillewaert | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，物种特写，拍摄深度未标注 |
| jelly.jpg | [深海水母](https://oceanexplorer.noaa.gov/multimedia/jellyfish/)，NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration | 北加州外海约 3,591 米 |
| dumbo.jpg | [小飞象章鱼](https://commons.wikimedia.org/wiki/File:Dumbo-hires.jpg)，NOAA Okeanos Explorer | 文件页标注 PD-USGov-NOAA |
| swirei.jpg | Gerringer, Linley, Jamieson, Goetze & Drazen (2017)，[Pseudoliparis swirei sp. nov.](https://doi.org/10.11646/zootaxa.4358.1.7)，Zootaxa 4358，图 2，X 光片由 Sandra Raredon 提供 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)，从[原文 PDF](https://mapress.com/zt/article/download/zootaxa.4358.1.7/13080)提取整幅图 2 的 JPEG。首页取景为 B 图，拍摄深度 7,485 米。相册展示完整图版 |
| challenger.jpg | [挑战者深渊西池南壁](https://commons.wikimedia.org/wiki/File:Challenger_Deep_Dive_071222_by_V_Vescovo_in_DSV_Limiting_Factor_-_Southern_Wall_of_Western_Pool.jpg)，Victor Vescovo，DSV Limiting Factor，2022-07-12 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，摄影者估计约 10,800 米，模拟终点 10,935 米采用 NOAA 资料 |

[NOAA Ocean Exploration 使用说明](https://oceanexplorer.noaa.gov/faqs/) 说明网站资料除特殊标注外属于公有领域。再使用时请保留相关署名、来源和内嵌元数据。图像中的标识归相应机构所有，未获得其对本项目的背书。

首页配乐《下潜》（`public/sounds/descent.mp3`）为本项目使用 AI 生成的 32 秒器乐曲。手机演示 `docs/descent.mp4` 使用浏览器竖屏录制画面，配以同一首乐曲。演示视频和首页长图使用以上摄影作品，画面有网页取景、文字和转场，按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享。

## 实拍片单及播放预览帧

`public/media/` 中的五个 MP4 均可本地播放。`public/posters/` 中同名的 JPG 从各自成片中截取，保留相应的署名和许可。播放时可在短片说明中打开原始来源。封面海层与拍摄深度分别标注。

| 文件 | 原作和作者 | 本项目中的处理与授权 |
| --- | --- | --- |
| singing-whale.mp4 | [Humpbackwhale singing](https://commons.wikimedia.org/wiki/File:Humpbackwhale_singing.webm)，Sylke Rohrlach，2014，汤加瓦瓦乌群岛 | WebM 转 H.264/AAC，保留原声。转码版和预览帧按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享 |
| nautilus.mp4 | [Nautiloiden im Sealife, München](https://commons.wikimedia.org/wiki/File:Nautiloiden_im_Sealife,_M%C3%BCnchen.ogv)，Ogmios，2009，以及 [Nautilus](https://commons.wikimedia.org/wiki/File:Nautilus.ogv)，Shizhao，2007 | 两段水族馆视频依次拼接、统一帧率、静音转码。合辑和预览帧按 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 分享 |
| beautiful-jelly.mp4 | NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration | [Beautiful Jelly](https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-express-ex2301-gallery-media-ex2301-dive03-jelly/)，北加州外海约 3,591 米，H.264 转码，保留全片，1280 × 720，约 30 秒 |
| dumbo.mp4 | [Dumbo Octopus](https://oceanexplorer.noaa.gov/multimedia/video-shorts-ex1907-dumbo1/)，NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration | 缩放到 1024 × 576，静音转码，保留片内英文字幕。地点为佛罗里达州基韦斯特外海 |
| alaska.mp4 | [Deep-Sea Snailfish](https://oceanexplorer.noaa.gov/multimedia/deep-sea-snailfish/)，NOAA Ocean Exploration, Seascape Alaska | 缩放到 1024 × 576，静音转码。摄于阿拉斯加湾 1,365 米深处，展示海沟层代表物种的同科近亲 |

CC BY-SA 条款适用于上表标明的影像及其改编版本。重新发布这些文件时，请保留来源、作者、改动说明及相应的许可链接。

## 科考照片和原声

- `public/images/sea-cucumber.jpg` 来自 [Sea Cucumber](https://oceanexplorer.noaa.gov/multimedia/sea-cucumber/)，NOAA Ocean Exploration, Gulf of Mexico 2017。
- `public/images/coral-garden.jpg` 来自 [Coral Garden](https://oceanexplorer.noaa.gov/multimedia/coral-garden/)，NOAA Ocean Exploration, 2025 Beyond the Blue。
- `public/images/rov.jpg` 来自 [Deep Discoverer Imaging Yorktown Wreck](https://oceanexplorer.noaa.gov/multimedia/deep-discoverer-imaging-yorktown-wreck/)，NOAA Ocean Exploration, 2025 Beyond the Blue。
- `public/images/anemone.jpg` 来自 [挑战者深渊下潜中的有柄海葵](https://commons.wikimedia.org/wiki/File:Stalked_Anenome_on_Challenger_Deep_Dive_Dr_Dawn_Wright_and_Pilot_Victor_Vescovo_071222.jpg)，Victor Vescovo，2022-07-12，与南壁照片拍于同一潜次，[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。
- `public/images/whale.jpg` 是听音站背景，来自 [Humpback Whale underwater shot](https://commons.wikimedia.org/wiki/File:Humpback_Whale_underwater_shot.jpg)，NOAA, modified by Jdforrester and Ed g2s，文件页标注 PD-USGov-NOAA。
- `public/sounds/` 下的三段鲸豚录音均取自 [Sounds in the Ocean · Mammals](https://www.fisheries.noaa.gov/national/science-data/sounds-ocean-mammals)，沿用原始录音，仅改文件名。按该站[引用表](https://www.fisheries.noaa.gov/s3/2023-06/SoundsPageCitations-2023-0.pdf)署名为 NOAA [National Oceanic and Atmospheric Administration]. NOAA Fisheries, NEFSC [Northeast Fisheries Science Center], Passive Acoustics Branch. 2023. Humpback Whale (`humpback.mp3`), Short-beaked Common Dolphin (`dolphin.mp3`), Sperm Whale (`sperm.mp3`)。
- `src/data/waveforms.json` 中的波形按每段录音等时长分成 162 组，从各组取绝对峰值后分别归一化，供定位播放使用。不同录音的显示高度不用于比较实际响度。

## 海底地形数据

NOAA National Centers for Environmental Information (2022). [ETOPO 2022 15 Arc-Second Global Relief Model](https://doi.org/10.25921/fd45-gt74). 使用 [15 角秒地表高程图幅 N15E135](https://www.ngdc.noaa.gov/mgg/global/relief/ETOPO2022/data/15s/15s_surface_elev_gtif/ETOPO_2022_v1_15s_N15E135_surface.tif) 中的一个子区。见 [NOAA 产品说明](https://www.ncei.noaa.gov/products/etopo-global-relief-model)。

- 区域为东经 141°–143.4°、北纬 10.55°–11.9°，576 列 × 324 行，共 186,624 个格点。网格中心从西北角起算，列向东、行向南，间距各为 1/240 度。
- 复现时可用 `gdal_translate -projwin 141 11.9 143.4 10.55 -of XYZ ETOPO_2022_v1_15s_N15E135_surface.tif slice.xyz` 导出。按行对第三列高程取负并四舍五入到整米，逐个写入无文件头的小端无符号 16 位整数文件 `src/data/challenger.bin`。本区域水深介于 1,851 与 10,581 米。
- 网格间距约 450 米，局部最深点可能未落在网格中心。格点值与 NOAA 给出的挑战者深渊约 10,935 米的点位水深有差异。地形图由程序依水深设色、按邻近坡度着色，每隔 500 米绘出等深线。剖面纵向放大，仅供教学观察。

## 字体

标题使用 [Noto Serif CJK SC Bold](https://github.com/notofonts/noto-cjk/tree/main/Serif)，© 2017–2024 Adobe。对标题所需汉字进行子集化，转换为 `public/fonts/serif-sc.woff`，随附 [SIL Open Font License 1.1](../public/fonts/OFL.txt)。

## 科普资料

- [海深与挑战者深渊](https://oceanservice.noaa.gov/facts/oceandepth.html)、[水压与深度](https://oceanservice.noaa.gov/facts/pressure.html)、[光线穿透](https://oceanservice.noaa.gov/facts/light_travel.html)由 NOAA National Ocean Service 提供。模拟器的图和数值仅供科普。海域、季节和水体条件均会影响实际光照。
- [座头鲸](https://www.fisheries.noaa.gov/species/humpback-whale)、[鹦鹉螺](https://www.fisheries.noaa.gov/species/chambered-nautilus)由 NOAA Fisheries 介绍。[马里亚纳狮子鱼原始物种描述](https://doi.org/10.11646/zootaxa.4358.1.7)发表于 Zootaxa。
- 科考手记按原始考察记录撰写中文解读。可查阅 [EX2502](https://oceanexplorer.noaa.gov/expedition/ex2502/) 与 [EX2503](https://oceanexplorer.noaa.gov/expedition/ex2503/) 航次资料。中文标题和文字均为本站科普编写。
