# Fashion & Art Studio 04

一款面向时尚、艺术与设计课堂的 Codex Skill。用滚动控制 Three.js 模型拆解，用拖动切换观察角度。支持中英文讲稿和 Scroll Remote 放映。

## 体验西装与 Tabi 结构

使用 Node.js 22 或更高版本，在仓库根目录运行以下命令。输出目录需为新目录。

```sh
node scripts/margiela.mjs ../margiela-demo
```

用支持 WebGL 2 的 Chrome 打开生成的 `../margiela-demo/Margiela.html`。第 5 页展示西装结构，第 8 页展示分趾鞋。滚动拆解，反向滚动复原，拖动旋转，Ctrl 加滚轮缩放。使用左右方向键翻页。

案例为独立教学研究，与品牌无隶属关系。AI 概念图与自建三维模型仅作结构示意，馆藏资料见演示末页。

## 使用 Skill

将仓库克隆到个人技能目录，在新对话中调用 `$fashion-art-presentation`。

```sh
git clone https://github.com/Codfish-cloud551/fashion-art-presentation.git "${CODEX_HOME:-$HOME/.codex}/skills/fashion-art-presentation"
```

示例请求：用时尚杂志风格分析褶裥如何改变服装廓形，做一段可回滚的折叠演示，附中英讲稿。

## 自定义

- [五套艺术指导](references/direction.md) 涵盖时尚杂志、奢华极简、美术馆、创意研究与实验视觉。
- [三维交互与模型接口](references/interaction.md) 说明如何为不同主题编写模型。只运行自己编写或审核过的模型脚本。
- [版式与数据结构](references/layouts.md) 说明如何组合图像、时间序列、比较与三维页面。

```sh
node scripts/create.mjs ../pleat-demo research assets/pleat.json
cd ../pleat-demo
python3 -m http.server 8080 --bind 127.0.0.1 --directory public
```

浏览器访问 http://127.0.0.1:8080 。静态预览不含跨设备同步，完整放映需启动 Worker，见 [SKILL.md](SKILL.md)。

## 致谢

演示引擎基于 [Scroll Remote](https://github.com/shizaishiwo323/scroll-remote)，保留[原项目 MIT 许可证](assets/base/LICENSE)。第三方依赖授权见 [vendor](assets/base/public/vendor/)。
