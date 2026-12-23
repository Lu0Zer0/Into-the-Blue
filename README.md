# 深蓝之境 · Into the Blue

Vue 3 + Vue Router + Vite　｜　[GitHub 仓库](https://github.com/Lu0Zer0/Into-the-Blue)　｜　[Gitee 课程仓库](https://gitee.com/luozer0/into-the-blue)

《深蓝之境》是一座从海面延伸到海沟的线上海洋展厅。从莫雷阿岛外海的座头鲸母子，到潜水器舷窗外的海沟南壁，六幕实拍照片串起一次模拟下潜。首页还收录了马里亚纳海沟地形、海深实验、五部独立实拍短片、四篇科考手记和三段鲸豚录音。六个独立栏目已预留入口，具体内容由各组员后续开发。

[32 秒手机演示，有配乐](https://raw.githubusercontent.com/Lu0Zer0/Into-the-Blue/main/docs/descent.mp4) · [手机端长图](docs/mobile.jpg) · [电脑端长图](docs/desktop.jpg) · [下载 GitHub 源码 ZIP](https://github.com/Lu0Zer0/Into-the-Blue/archive/refs/heads/main.zip)

<details>
<summary>展开查看手机端首页</summary>

<img src="docs/mobile.jpg" width="390" alt="深蓝之境手机端首页，依次展示海面场景、海深模拟、海沟地形、短片、手记和水下录音">

</details>

<details>
<summary>展开查看电脑端首页</summary>

![深蓝之境电脑端完整首页](docs/desktop.jpg)

</details>

## 在 IntelliJ IDEA 中打开

推荐使用 Node.js 24 LTS 和随附的 npm。准备继续协作或推送到 Gitee 时，优先使用 Git 克隆，以便保留提交历史。

1. 在 IDEA 选择 **从版本控制获取**，粘贴 `https://github.com/Lu0Zer0/Into-the-Blue.git`，点击 **克隆**。已下载 ZIP 的同学也可完整解压，打开含 `package.json` 的文件夹。GitHub 自动生成的 ZIP 不包含 `.git`。
2. 在项目根目录打开终端，依次运行以下两条命令，第一次安装依赖需要联网。

```sh
npm ci
npm run dev
```

打开终端打印的本地地址。停止开发服务可按 Ctrl+C。请从开发服务器访问页面，直接双击源码中的 index.html 无法启动 Vue。

生产构建使用 `npm run build`，构建完成后用 `npm run preview` 检查。网站使用哈希路由，刷新独立页面不需要额外服务器重写规则。

## 从 GitHub 同步到 Gitee

从 GitHub 克隆后，`origin` 指向 GitHub。仓库负责人可以单独添加名为 `gitee` 的远程地址。先用 `git remote -v` 核对已有配置，添加操作只需执行一次。

```sh
git remote add gitee https://gitee.com/luozer0/into-the-blue.git
git push gitee main
```

如果使用的是已配置 Gitee 的 IDEA 工程包，请直接在 IDEA 的 **Git → 管理远程** 中检查目标地址，再用 **Git → 推送**。首次推送按提示登录有写入权限的账号。若远端已有其他人的提交，先获取并合并改动，避免强制推送。

## 项目结构

- `src/App.vue` 放置公共导航、页面出口和页脚。
- `src/router/index.js` 统一定义栏目名称和路径，顶栏与页脚均从此处读取。
- `src/views/HomeView.vue` 和 `src/styles/home.css` 负责首页结构和下潜场景排版。
- `src/components/home/DiveJourney.vue` 负责分镜、标记和仪表，`OceanSnow.vue` 绘制转场中的海雪。
- `src/composables/useDescent.js` 处理滚动、自动播放、键盘和手势。`src/data/descent.js` 定义分镜、深度映射和压强估算。
- `src/components/home/TrenchSurvey.vue` 和 `src/data/bathymetry.js` 按需读取 `src/data/challenger.bin`，用 Canvas 绘制地形、SVG 绘制经线剖面。
- `src/components/home/` 包含首页目录、下潜模拟器、片单、手记、听音站和共享弹窗。
- `src/data/scenes.js` 记录首页的海层范围、图片和生物信息，每项引用 `films.js` 中相应的影片。科考文章在 `journal.js`，录音波形在 `waveforms.json`。
- `src/components/` 包含导航、页脚、媒体弹窗和栏目占位组件。
- `src/composables/useOceanAudio.js` 管理全站配乐并协调视频、录音播放。配乐默认关闭。
- `public/images/`、`public/media/`、`public/sounds/` 放置本地素材。详见 [影像来源](docs/credits.md)。

## 页面与功能

| 页面 | 地址 | 文件（位于 src/views） | 当前状态 |
| --- | --- | --- | --- |
| 首页 | `#/` | HomeView.vue | 六幕实拍下潜、影像相册、海深实验、交互地形、五部短片、科考手记与收藏、鲸豚录音、配乐 |
| 深海探索 | `#/dive` | DiveView.vue | 预留 |
| 生物图鉴 | `#/atlas` | AtlasView.vue | 预留 |
| 海域地图 | `#/map` | MapView.vue | 预留 |
| 探测科技 | `#/technology` | TechnologyView.vue | 预留 |
| 海洋保护 | `#/conservation` | ConservationView.vue | 预留 |
| 知识挑战 | `#/quiz` | QuizView.vue | 预留 |

### 首页使用说明

- **滚动下潜**　手机向上滑动或用鼠标向下滚动，水深和压强跟随画面变化。反向滚动即可上浮。点“开始下潜”自动播放约 30 秒，点“暂停下潜”或手动滚动随时接管。点顶栏声波图标可开启配乐。
- **海层定位**　用屏幕右下角的箭头、键盘左右键或手机横向滑动切换场景。电脑端还可以点右侧标尺跳转。系统偏好“减少动态效果”时，主按钮逐幕切换，关闭海雪和淡入淡出。
- **实拍相册**　六幕都可点击画面上的加号，查阅照片、地点、署名与来源。可翻到上一张或下一张，点“查看大图”查看本地高清文件。前五幕各有一部实拍短片。按 Esc 或点右上角关闭弹窗。各幕是不同海域和航次的记录，模拟深度不代表每张照片的拍摄深度。
- **海深实验**　途中点“跳过下潜”，或抵达海底后点“探索海深”，会把当前深度带入实验。可用滑杆、键盘或海层按钮改变深度，观察潜水器位置、光照与绝对压强估算值。海层按段展示，滚动距离与真实海深不成正比。
- **海沟地形**　末幕点击“海沟地形”可直达地图。选取北坡、沟底、南坡，或在图上点选和拖动。方向键移动一格，按住 Shift 可移动十格。剖面从北向南读取当前经线的水深。数据来源、分辨率与测深差异见 [地形数据说明](docs/credits.md#海底地形数据)。
- **深蓝放映室**　直接点片单播放，支持上一部、下一部及浏览器原生进度和全屏控制。座头鲸有原声，其他四部为无声版。鹦鹉螺为水族馆实拍，狮子鱼为同科近亲实拍。详见各片的片源链接及 [素材与授权](docs/credits.md)。
- **科考手记**　阅读四篇带有照片和出处的文章。点书签收藏，使用“已收藏”筛选。记录保存在当前浏览器的本地存储，未上传服务器。
- **水下听音站**　点击播放或选择座头鲸、短吻真海豚、抹香鲸。可点击或拖动波形定位进度。录音与视频播放时自动关闭首页配乐。

照片、影片、录音和标题字体都在 `public/`，播放无需第三方视频服务。只有查看外部资料时才需要访问来源网站。单独提供的 IDEA 压缩包附带的“预览首页.html”位于项目文件夹旁边，引用相邻工程目录中的素材。它是打包时的静态快照，修改源码后请用开发服务器预览最新结果。

## 小组成员与分工

组号待填。以下是建议分工，提交课程作业前请按实际开发情况补全姓名、学号、页面功能和主要贡献。

| 姓名 | 学号 | 负责栏目 | 拟开发功能 | 实际贡献 |
| --- | --- | --- | --- | --- |
| 待填 | 待填 | 深海探索 | 深海地貌对比、航次路线 | 待填 |
| 待填 | 待填 | 生物图鉴 | 检索、筛选、详情 | 待填 |
| 待填 | 待填 | 海域地图 | 地点及观测资料关联 | 待填 |
| 待填 | 待填 | 探测科技 | 设备筛选与对比 | 待填 |
| 待填 | 待填 | 海洋保护 | 行动清单、进度保存 | 待填 |
| 待填 | 待填 | 知识挑战 | 答题、计分与解析 | 待填 |

首页、公共组件和联调分工待填。项目框架与首页由 Codex 辅助生成。

## 小组协作

仓库负责人首次推送后，组员从 Gitee 克隆同一个仓库，从最新版 main 分支分别创建自己的功能分支。每人替换自己页面中的 SectionPlaceholder 即可，公共导航和页脚已存在。下面用生物图鉴分支演示。

```sh
git switch -c feature/atlas
```

修改 `src/views/AtlasView.vue` 后测试并提交，在 Gitee 发起合并请求。不要把 Gitee 令牌或个人 IDE 配置提交到公开仓库。最终提交前核对匿名访问、六人贡献和七个页面，再从 Gitee 最新提交导出课程要求的源码包。
