# 深蓝之境 · Into the Blue

[项目仓库](https://gitee.com/luozer0/into-the-blue)　｜　Vue 3 + Vue Router + Vite　｜　课程小组项目

《深蓝之境》用五张海洋封面串起从阳光层到海沟层的旅程。当前版本完成了首页和公共框架，六个独立栏目已预留入口，具体内容由各组员后续开发。

## 在 IntelliJ IDEA 中打开

1. 完整解压 ZIP，保留隐藏的 `.git` 文件夹。用 **文件 → 打开** 选择含 `package.json` 的 `into-the-blue` 文件夹。
2. 本地运行推荐 Node.js 24 LTS，自带 npm。第一次安装依赖需要联网。在 IDEA 的终端执行以下两条命令。
3. 用浏览器打开终端打印的本地地址。停止开发服务可按 Ctrl+C。

```sh
npm ci
npm run dev
```

生产构建使用 `npm run build`，构建完成后用 `npm run preview` 检查。网站使用哈希路由，刷新独立页面不需要额外服务器重写规则。直接双击源码中的 index.html 无法启动 Vue。

## 项目结构

- `src/App.vue` 放置公共导航、页面出口和页脚。
- `src/router/index.js` 统一定义栏目名称和路径，顶栏与页脚均从此处读取。
- `src/views/HomeView.vue` 和 `src/styles/home.css` 负责首页排版、切换和手势。
- `src/data/scenes.js` 记录首页的海层范围、图片、名称和署名。
- `src/components/` 包含导航、页脚、媒体弹窗和栏目占位组件。
- `src/composables/useOceanAudio.js` 使用 Web Audio API 实时合成水下环境音，默认关闭。
- `public/images/`、`public/media/` 放置本地素材。详见 [影像来源](docs/credits.md)。

## 页面与功能

| 页面 | 地址 | 文件（位于 src/views） | 当前状态 |
| --- | --- | --- | --- |
| 首页 | `#/` | HomeView.vue | 五个海层封面、图片查看、实拍短片、环境音、手机菜单、导航和页脚 |
| 深海探索 | `#/dive` | DiveView.vue | 预留 |
| 生物图鉴 | `#/atlas` | AtlasView.vue | 预留 |
| 海域地图 | `#/map` | MapView.vue | 预留 |
| 探测科技 | `#/technology` | TechnologyView.vue | 预留 |
| 海洋保护 | `#/conservation` | ConservationView.vue | 预留 |
| 知识挑战 | `#/quiz` | QuizView.vue | 预留 |

点击“开始下潜”切换首页海层封面。也可用左右方向键、屏幕下方的箭头或在手机上横向滑动。点击生物名称可查看原图和署名，点击“观看短片”可以播放约 30 秒的水母实拍。按 Esc 或点关闭按钮退出弹窗。顶部“深海探索”是独立栏目入口。

## 小组成员与分工

组号待填。以下是建议分工，提交课程作业前请按实际开发情况补全姓名、学号、页面功能和主要贡献。

| 姓名 | 学号 | 负责栏目 | 拟开发功能 | 实际贡献 |
| --- | --- | --- | --- | --- |
| 待填 | 待填 | 深海探索 | 滚动下潜、海层切换 | 待填 |
| 待填 | 待填 | 生物图鉴 | 检索、筛选、详情 | 待填 |
| 待填 | 待填 | 海域地图 | 地点及观测资料关联 | 待填 |
| 待填 | 待填 | 探测科技 | 设备筛选与对比 | 待填 |
| 待填 | 待填 | 海洋保护 | 行动清单、进度保存 | 待填 |
| 待填 | 待填 | 知识挑战 | 答题、计分与解析 | 待填 |

首页、公共组件和联调分工待填。首版项目框架与首页由 Codex 辅助生成。

## 小组协作

仓库负责人首次推送后，组员从 Gitee 克隆同一个仓库，从最新版 main 分支分别创建自己的功能分支。每人替换自己页面中的 SectionPlaceholder 即可，公共导航和页脚已存在。下面用生物图鉴分支演示。

```sh
git switch -c feature/atlas
```

修改 `src/views/AtlasView.vue` 后测试并提交，在 Gitee 发起合并请求。不要把 Gitee 令牌或个人 IDE 配置提交到公开仓库。最终提交前核对匿名访问、六人贡献和七个页面，再从 Gitee 最新提交导出课程要求的源码包。
