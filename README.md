# Kelun Wang — Personal Website

这是 Kelun Wang 的个人分析与作品集网站，使用 [Quarto](https://quarto.org/) 生成，并通过 GitHub Pages 发布到 [kelunwang.com](https://kelunwang.com)。

## Repo 内容

- `index.qmd`：首页，包含个人简介、照片、精选作品和技能展示。
- `resume.qmd`：简历重点、教育与工作经历时间线，以及 PDF 下载入口。
- `portfolio.qmd`：Work 页面，按项目快速展示问题、方法、结果和技术栈。
- `contact.qmd`：联系方式、San Jose 地图和联系表单。
- `posts/`、`projects/`：项目详情和分析文章。
- `files/`：照片、项目插图、简历 PDF 和其他静态资源。
- `styles.css`：全站响应式布局、浅色/深色主题和组件样式。
- `docs/`：Quarto 生成的静态网站文件，GitHub Pages 从这里发布。
- `_quarto.yml`：网站导航、输出目录、主题和渲染配置。

## 当前更新结果

- 统一了 Home、Resume、Work、Contact 的导航、字体层级、间距和页面宽度。
- 支持跟随系统的浅色/深色模式，并调整卡片、文字、边框和项目插图在两种主题下的可读性。
- 首页保留更紧凑的个人介绍、放大的头像、San Diego / San Jose 信息和分组技能 logo。
- Resume 页面改为重点信息与时间线布局，保留 PDF 下载按钮，不再直接铺开 PDF 预览。
- Work 页面压缩了开场区域，用更高信息密度的项目卡片展示项目背景、方法、影响和技术。
- Contact 页面加入头像、固定联系方式卡片、San Jose 地图和表单。
- 联系表单使用 FormSubmit，提交内容会转发到 `kelun0925@gmail.com`；上线后首次使用可能需要按 FormSubmit 的确认邮件完成激活。

## 本地预览

需要先安装 Quarto。进入仓库根目录后运行：

```bash
quarto preview
```

浏览器打开终端显示的本地地址即可预览。生成发布文件：

```bash
quarto render
```

请编辑 `.qmd`、`styles.css` 和 `files/` 中的源文件，不要直接修改 `docs/`；修改后重新运行 `quarto render`。

## 发布流程

网站发布文件位于 `docs/`，自定义域名由根目录的 `CNAME` 指定。完成修改后：

```bash
quarto render
git add -A
git commit -m "Update website"
git push origin main
```

GitHub Pages 会根据仓库设置自动更新 `kelunwang.com`。如果页面没有立刻变化，可以等待几分钟并刷新浏览器缓存。
