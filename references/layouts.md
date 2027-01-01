# 演示编排

每页保留 title、steps。caption 作为第二步观点，credit 给短出处，label 给章节号。中英文用 zh/en 对象，公用编号可用字符串。可选 dark 为 true 时使用深色纸面。单页只选一种 layout。

- question 以短句建立问题。closing 用较小字号回收开篇，适合质疑或行动建议。
- spread 大幅照片配下方标题。image 是本地图片路径。默认完整显示，核实无证据被截掉才能设 crop 为 true。
- object 整件在左、展签在右。compare 反向排布。二者均需要 image，图注写清来源与图像性质。
- sequence 时间或过程。sequence 传 1 至 4 对短值，例如 [["1950s","舞会裙"],["1991","背心"]]。顺序由滚动进度揭示。
- ledger 质性比较。rows 是最多五行的三列表，首行写维度名，例如 [["物件","操作","解读"],["人台","穿上工具","比例被建构"]]。末行作反例。短语过长拆页。
- model 默认主动设计主题模型，详见 interaction.md。五个内置示例是练习对象。定制模型在副本 public/js/models.js，普通页面排版在 layouts.js。专案绘图参考 assets/margiela/draw.js。不要将示例模型误用成别的品牌藏品。

建议按题目调整起点。时装人物可从 spread 到 question、object、compare 和 closing。工艺从 object 到 spread、sequence 和 object。策展从完整作品到并置与展签。研究以 question 起笔，经过 sequence 和 ledger 留出反例。实验从建立常态到 model 再倒放回 closing。每套都需要按来源修改镜头与顺序。

运行 node scripts/margiela.mjs 新目录 复现完整双语课堂案例。生成目录的 Margiela.html 独立离线可读。public 与 worker 是 Scroll Remote 版本。自定义案例的文字、来源、画面和播放控制分别位于 assets/margiela 的 data.js、draw.js、view.html，三维模型和相机控制在 atelier.js、live.js。四幅概念摄影由 AI 生成，仅作讲解示意，不能作为馆藏证据。
