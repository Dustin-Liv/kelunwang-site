# Kelun Wang — Personal Website

投资研究、策略与商业分析作品集。使用 Quarto 构建，通过 GitHub Pages 发布到 [kelunwang.com](https://kelunwang.com)。

## 设计与内容原则

保留经过多次优化的原有 UI：卡片插画与配色、响应式排版、深浅主题、首页照片和技能图标、联系页地图和表单，以及美国电话。事实和内容更新不应自动简化这些设计。

项目分为两个独立页面，使用相同的卡片布局：

- **[Business Projects](business-projects.qmd)**：CSI、Kellen Finance Dashboard、Qualcomm DCF Valuation、Bain Cup / Pagoda，共 4 篇。CSI 排在第一位。
- **[Data Analysis](data-analysis.qmd)**：S-Mobile、FiTech、Pentathlon、Creative Gaming、Intuit、Tuango，以及 A/B Testing、Difference-in-Differences、Poisson、MaxDiff，共 10 篇。

卡片与文章采用“叙事性大标题 + 清楚说明项目的小标题”。卡片顶部不添加关键词行，底部保留项目名称和技术等标签。`portfolio.qmd` 保留为旧 Work 地址的兼容跳转。

## 目录结构

```text
kelunwang-site/
├── README.md                    # 当前维护说明
├── _quarto.yml                  # 22 个发布页面、导航、主题与资源配置
├── index.qmd                    # 首页与两个项目集合的快捷入口
├── business-projects.qmd        # 商业项目列表
├── data-analysis.qmd            # 数据分析项目列表
├── portfolio.qmd                # 旧 Work 地址兼容跳转
├── resume.qmd / contact.qmd     # 简历与联系页
├── citic/                       # 实习博客页面、解锁脚本及加密内容
├── styles.css                   # 全站原有设计
├── files/                       # 共享的正式公开素材
│   ├── Kelun_Wang_Resume.pdf    # 正式 Master Resume
│   ├── resume.pdf              # 相同内容的旧链接兼容副本
│   ├── project-art/            # 项目封面插画
│   └── *.css                   # 案例、标题和卡片的补充样式
├── projects/                    # 研究、软件与业务案例；各自保存 assets/
├── posts/                       # 原有课程文章、公开复现数据与图表
├── scripts/                     # 网站检查、图表生成和项目复现脚本
│   ├── check_site.py
│   ├── analytics/
│   ├── business/
│   └── finance/
├── documentation/changes/       # 历史审阅、更新与发布记录；不生成网页
├── local/                       # 仅本机保存，Git 忽略且不发布
│   ├── inputs/                 # 收到的原始简历等文件
│   └── plans/                  # 旧 AI 操作计划，作为历史参考
├── _extensions/                 # Quarto 扩展
└── docs/                        # Quarto 生成的 GitHub Pages 发布文件
```

`CNAME` 和 `.nojekyll` 在根目录及发布目录均需保留。`.quarto/` 是被 Git 忽略的本地构建缓存。不要直接编辑 `docs/` 中的页面，修改源文件后重新构建。

根目录原始来稿已归档到 `local/inputs/Kelun_Wang_Resume.pdf`；原执行计划归档到 `local/plans/CODEX_WEBSITE_REFRESH_PLAN_v2.md`。旧计划不取代用户后来明确的设计与内容要求。两份原文件完整保留，正式公开简历仍位于 `files/`，现有下载链接不变。

## 本地构建与预览

已使用 Quarto 1.9.36 验证。课程文章需要 R、knitr、rmarkdown、dplyr、ggplot2、gt、scales、tidyr、purrr；数据使用仓库相对路径。全站正式构建不依赖 Python/Jupyter 内核。

```sh
quarto render
python3 scripts/check_site.py
quarto preview --no-browser
```

也可以直接预览已经生成的 `docs/`：

```sh
python3 -m http.server 4201 --bind 127.0.0.1 --directory docs
```

打开 [首页](http://127.0.0.1:4201/)、[商业项目](http://127.0.0.1:4201/business-projects.html) 或 [数据分析项目](http://127.0.0.1:4201/data-analysis.html)。已有服务运行时无需重复启动；重新构建后刷新浏览器即可。

仅修改单篇时可使用 `quarto render projects/bain-cup-pagoda/index.qmd`；修改全局导航或发布前应构建全站。`scripts/check_site.py` 检查发布页面的本地链接、锚点、简历一致性和域名文件。

## 简历与研究素材

更新简历时，将批准的最新 PDF 同时复制到 `files/Kelun_Wang_Resume.pdf` 和 `files/resume.pdf`，再重新构建并检查。不要只替换 `local/inputs/` 中的归档件。

CSI 页面只包含已经审阅的报告重绘图、定性结果、情景估算与通用覆盖检查片段；不发布核心评分代码和原始客户报告。Finance Dashboard 的界面截图采用合成数据。高通和 Bain Cup 使用报告重绘图，明确区分历史研究、当年的预测及文章新增的解释性分析。Bain Cup 的公开署名统一为 **Kelun Wang & Team**。

原始课程仓库和新增报告在网站目录外读取；网站保留聚合结果、来源链接与重绘图。地方政府债务研究页继续可访问，但未加入上述 14 个展示项目。

## 更新 CITIC 实习看板

`local/citic/tracker.json` 保存交接稿里的实习起止日期、月历、里程碑、任务和评论快照。任务在 `tasks` 数组中按顺序生成 M/S 编号，进度按 `red`、`amber`、`green` 分别记 0%、70%、100%，每线取平均值。日期按浏览器本地日期计算，可用 `?today=2026-12-07` 对照交接稿。线上看板为静态只读版，修改任务或评论快照须更新本地数据并重新发布。`_design/` 是本地设计交接目录。看板使用[中信证券香港官网标识](https://www.citics.com.hk/en/)。

`local/citic/posts.json` 保存可选的更新日志，按日期从新到旧展示，正文用 `\n\n` 分段。空数组 `[]` 会隐藏更新日志。计划和正文均保存在 Git 忽略的 `local/` 下。

```json
[
  { "date": "2026-12-07", "title": "文章标题", "body": "第一段\n\n第二段" }
]
```

每次更新后，运行下列命令并在提示时输入当前看板密码。加密脚本需要 Node.js，GitHub Pages 发布 `citic/blog.enc.json` 的加密副本。更新源文件或更换密码后都需重新加密。

```sh
python3 -c 'from getpass import getpass; print(getpass("CITIC password: "))' | node scripts/encrypt_citic.mjs
quarto render
python3 scripts/check_site.py
```

提交加密文件和生成的 `docs/`，GitHub Pages 会发布到 `https://kelunwang.com/citic/`。浏览器在本地解密，密码强度决定了公开密文抵抗离线猜测的能力。实习内容涉及公司内部资料时，应使用公司批准的分享渠道。

## 图表与分析复现

S-Mobile、FiTech、Pentathlon 的复现环境为 Python 3.12。将示例路径替换为本机的课程仓库路径：

```sh
python3 -m venv /tmp/kelun-analytics-env
/tmp/kelun-analytics-env/bin/pip install -r scripts/analytics/requirements.txt
/tmp/kelun-analytics-env/bin/python scripts/analytics/reproduce.py s-mobile --repo /path/to/mgta455-s-mobile-Group-6
/tmp/kelun-analytics-env/bin/python scripts/analytics/reproduce.py fitech --repo /path/to/mgta455-fitech-Group-6
/tmp/kelun-analytics-env/bin/python scripts/analytics/reproduce.py pentathlon --repo /path/to/mgta455-pentathlon-nptb-Group-6
/tmp/kelun-analytics-env/bin/python scripts/analytics/figures.py
```

各项目的 `assets/results.json` 保存聚合结果、源 commit、输入 SHA-256 和依赖版本。与原 notebook 的方法差异在文章及历史审阅记录中说明。

`scripts/business/figures.py` 使用 NumPy 和 Matplotlib 生成高通及 Bain Cup 的深浅主题图表；源数值与对账断言随脚本保存。`scripts/finance/` 保存合成数据截图及架构图脚本。重新生成素材后应重新运行 Quarto。

## 发布与版本控制

GitHub Pages 使用 **`main` 分支的 `/docs`**，自定义域名为 `kelunwang.com`。源文件和构建产物一起提交；推送 `main` 后由既有 Pages 流程部署。

此次项目扩展沿着原有历史完成：

| 提交 | 内容 |
|:--|:--|
| `da7ebf0` | 原有设计基准 |
| `a198245` | 恢复原有 UI，保留批准的事实修正 |
| `9acc36a` | CSI 项目与报告图表 |
| `7151211` | 三篇复现的商业分析案例 |
| `a184a9a` | 文章审阅及 Finance Dashboard |
| `50f3761` | 两个项目页面、高通估值与 Bain Cup |

开发分支 `work-pages-business-local` 保留完整增量历史，经检查后使用 merge commit 合入 `main`。不强制推送，不重写已发布历史。发布后确认 GitHub Pages 构建成功，并核对线上首页、两个项目集合、文章及 PDF。

如需回退合并版本，使用 `git revert -m 1 <merge-commit>` 并正常推送；修正内容时从当前主线继续提交。

历史记录位于 [documentation/changes](documentation/changes/)。其中“仅本地、未部署”等说明描述各次更新当时的状态；当前发布状态以 GitHub Pages 部署和 `main` 为准。
