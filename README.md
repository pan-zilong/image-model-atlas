# 生图纪年 · Image Model Atlas

**2013 — 2026　／　261 个模型与技术节点　／　中文交互图谱**

[进入网站](https://pan-zilong.github.io/image-model-atlas/) · [重点导读](https://pan-zilong.github.io/image-model-atlas/#milestones) · [模型索引](https://pan-zilong.github.io/image-model-atlas/#archive) · [开源社区](https://pan-zilong.github.io/image-model-atlas/#community)

一位设计师想画一张海报。人物站在左侧，右上角留给标题。初稿出来后，还要把人物往后移半步，保留原来的光线。

对人来说，这只是几句修改意见。对图像生成模型来说，读懂描述、守住构图、改动局部，走过了不同的技术道路。

《生图纪年》从这些创作问题出发，沿着论文、模型发布记录和社区实践，追踪十余年间创作者一步步获得的控制能力。

## 从哪里开始读

| 你想知道什么 | 可以这样逛 |
| --- | --- |
| 一张图是怎样生成的？ | 打开[发展时间轴](https://pan-zilong.github.io/image-model-atlas/#timeline)，切换到按模型浏览。从 GAN 翻到 DDPM，再看潜空间扩散如何改变生成过程。 |
| 怎样让画面听从草图？ | 在[重点导读](https://pan-zilong.github.io/image-model-atlas/#milestones)找到 ControlNet，看看轮廓、深度和姿态能给文字补充哪些信息。 |
| 同名模型的不同版本有何差别？ | 在[模型索引](https://pan-zilong.github.io/image-model-atlas/#archive)搜索模型名，勾选「只看本版本反馈」，对照参数出处和使用体验。 |
| 一个底模怎样长出众多分支？ | 在[开源社区](https://pan-zilong.github.io/image-model-atlas/#community)打开「模型谱系」，比较 SDXL Turbo 与 Illustrious XL 的上游关系，再去「海报实验」看工具怎样配合。 |
| 想把零散术语串起来？ | 进入[技术脉络](https://pan-zilong.github.io/image-model-atlas/#guide)，带着刚读过的模型回看技术演进。 |

## 怎么读这些资料

- **收录范围**　时间轴并列记录论文、技术方法、开放权重模型与商业产品。261 是本版节点数，同一系列可能有多个版本。重点导读只选取能说明生成方法、创作控制或社区开发条件发生转变的案例。
- **参数与许可**　参数量请结合具体版本与统计范围阅读。未公布的数值保留未知。权重可下载、代码开源和允许商用是三个不同的问题，使用前请查对应版本的许可。
- **社区评价**　本版包含 175 条本版本反馈、33 条同系列反馈与 53 条研究评述。单条体验受提示词、硬件和工作流影响。点击节点中的来源链接，可以回到原文核对。
- **模型谱系**　图中展示部分有上游依据的分支。微调、蒸馏和外挂适配分别标示，连线含义请参考图例。

## 本地运行

直接访问网站无需登录。若想修改网页，下载并解压仓库，在包含 `index.html` 的目录启动静态 HTTP 服务。安装了 Python 3 的 Windows 用户可以运行

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 http://127.0.0.1:8000/ 。网页会读取 `archive.json`，直接双击 HTML 可能无法加载资料。

| 文件 | 内容 |
| --- | --- |
| `archive.json` | 时间轴、导读、参数、配图与评价的关联数据 |
| `art/` | 节点资料图 |
| `index.html`、`app.js`、`journey.js`、`studio.js` | 页面结构与交互逻辑 |
| `styles.css`、`journey.css`、`studio.css` | 视觉样式与响应式布局 |
| [下载 CSV](./模型时间轴与重点导读.csv) | 适合筛选、对读的模型资料与评价来源 |

## 一起补全这部纪年

欢迎[提交 Issue](https://github.com/pan-zilong/image-model-atlas/issues/new)。勘误请附上**模型与版本、当前记载、建议修改、原始出处**。分享实测时，可以补充提示词、采样设置和运行环境，方便他人复现。请先遮去截图里的账号、本地路径和密钥。

资料图、论文与第三方项目的权利归各自权利人所有，出处见站内节点。转载前请核对授权。涉及图片署名、移除请求或合作，请联系 [zilongp584@gmail.com](mailto:zilongp584@gmail.com)。
