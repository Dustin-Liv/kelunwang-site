# Kelun Wang — Personal Website

投资研究、策略与商业分析作品集，使用 Quarto 生成，通过 GitHub Pages 发布到 https://kelunwang.com。

## 更新原则

以 `da7ebf0` 的原设计为基准。内容更新应保留布局、地图、表单、美国电话、照片、技能图标、项目卡片和不冲突的文案；不要因简历或操作计划而自动简化 UI。只有用户明确要求重新设计时才改变这些设计。

## 文件与内容

- `index.qmd`：保留原首页问候、个人介绍、照片、San Diego / San Jose 信息，以及技能图标和悬停说明。
- `resume.qmd`：保留原摘要卡片、教育与经历时间线、项目卡片、技能图标及 PDF 下载入口；按已批准简历校正事实。
- `portfolio.qmd`：保留原项目插图卡片及相对排序；CSI 居首，新增 S-Mobile、FiTech、Pentathlon 三篇复现案例，共 11 个展示项目。
- `contact.qmd`：恢复原 San Jose 地图、联系表单、悬浮联系卡片，以及用户明确保留的美国电话 `(702) 349-3708`。公开邮箱为 `career@kelunwang.com`；表单沿用原有 FormSubmit 收件端点，避免更换现有投递配置。
- `projects/`、`posts/`：研究概述和分析案例。
- `files/Kelun_Wang_Resume.pdf`：网站使用的正式 Master Resume；`files/resume.pdf` 是内容相同的兼容副本，保留旧链接。
- `styles.css`：原有响应式设计、浅色/深色主题，以及此次内容更新所需的样式。
- `_quarto.yml`：正式构建的十六个页面、自定义域名元数据与静态资源配置。
- `docs/`：生成的发布文件；不要在这里直接修改页面内容。

原七个项目及文章全部恢复发布。HW2 使用用户已有 Card–Krueger 公开复现数据，已复制到 `posts/hw2/public.dat`，通过仓库相对路径读取。

CSI 页面包含经用户审阅的报告重绘图、定性研究结果、产能估算与三行通用覆盖检查代码；未包含核心评分公式、完整源码或原始客户报告。地方政府债务研究中的约 8% 增长估计明确限定为研究政策情景下的模型结果。

## 本地构建与检查

本次使用 Quarto 1.9.36。课程文章构建依赖 R、knitr、rmarkdown，以及 dplyr、ggplot2、gt、knitr、scales、tidyr、purrr；所需数据已在仓库内。正式构建不依赖 Python/Jupyter 内核。

```bash
quarto render
python3 scripts/check_site.py
quarto preview --no-browser
```

`quarto check` 可用于检查机器环境。此次机器的通用检查发现旧 Jupyter 内核指向不存在的解释器；这不影响上述正式构建。只有运行依赖 Jupyter 的其他文档时才需修复该内核配置。

更新简历时，将最新批准的 PDF 同时复制到 `files/Kelun_Wang_Resume.pdf` 和 `files/resume.pdf`，重新构建。Google Drive 作为长期可编辑来源，网站始终提供仓库中的静态 PDF。根目录原始执行计划和来稿 PDF 作为本地交接文件保留，不发布。

## 发布与溯源

已通过 GitHub API 确认：Pages 使用 **`main` 分支的 `/docs`**，域名为 `kelunwang.com`。根目录及生成目录的 `CNAME` 和 `.nojekyll` 必须保留。

本次修正分支为 `restore-original-ui-factual-updates`，以 `da7ebf0`（`design-refresh-2026`）的原始 UI 为底稿。保留原布局、样式、组件和不冲突的文案，只修正必要事实。上一轮更新仍保留在 `refresh-research-portfolio-2026-09`，历史不重写。开发分支经检查后，以保留历史的 merge commit 合入 `main`，随后推送触发现有 Pages 部署。无需切换托管平台。

发布前检查源文件和生成文件的 diff，仅暂存本次修改；发布后确认 GitHub Pages 构建成功，并访问首页、简历、作品集、项目页及两个 PDF 地址。需要回退时，对合并提交使用 `git revert -m 1 <merge-commit>` 并正常推送，避免重写历史。


## 新增商业分析案例：本地复现与预览

已筛选 S-Mobile（流失预测与先验修正）、FiTech（产品及投放优化）、Pentathlon（下一产品推荐）三项。Tuango 与 Creative Gaming 沿用既有文章，避免重复；梯度下降仓库仍是未完成的基础练习，不加入 Work。原始数据与课程仓库保留在网站目录之外，页面只使用聚合结果和重新生成的 SVG 图表。

`analytics-case-studies-local` 基于已审阅 CSI 的本地提交 `9acc36a`。本轮不 push、不部署。

复现环境为 Python 3.12。数据目录参数指向您克隆的原始课程仓库；以下示例中的路径需换为本机路径：

```bash
python3 -m venv /tmp/kelun-analytics-env
/tmp/kelun-analytics-env/bin/pip install -r scripts/analytics/requirements.txt
/tmp/kelun-analytics-env/bin/python scripts/analytics/reproduce.py s-mobile --repo /path/to/mgta455-s-mobile-Group-6
/tmp/kelun-analytics-env/bin/python scripts/analytics/reproduce.py fitech --repo /path/to/mgta455-fitech-Group-6
/tmp/kelun-analytics-env/bin/python scripts/analytics/reproduce.py pentathlon --repo /path/to/mgta455-pentathlon-nptb-Group-6
/tmp/kelun-analytics-env/bin/python scripts/analytics/figures.py
```

各项目 `assets/results.json` 记录聚合结果、源 commit、输入 SHA-256 和依赖版本。FiTech 分组二项模型与原 notebook 权重模型等价；Pentathlon 分消息模型与原全交互模型等价；S-Mobile 移除无效权重参数、只做一次先验修正，排列重要性使用三次重复。展示结果均来自新运行，具体差异在各文章末尾说明。

只构建更新的页面，不必重跑全站较慢的 R 课程分析：

```bash
quarto render projects/s-mobile-churn/index.qmd
quarto render projects/fitech-offer-design/index.qmd
quarto render projects/pentathlon-next-product/index.qmd
quarto render portfolio.qmd
python3 scripts/check_site.py
python3 -m http.server 4201 --bind 127.0.0.1 --directory docs
```

预览地址为 `http://127.0.0.1:4201/portfolio.html`。已有预览服务运行时，只需重新构建并刷新浏览器。
