# Jack 的技术笔记

Jack 的个人技术博客，使用原生 HTML、CSS 与 SVG，发布到 GitHub Pages。

- 首页：https://jack1412.github.io/
- Qwen3 在线记忆实验：https://jack1412.github.io/lifelong-learning-agent/
- MiniMind 图解：https://jack1412.github.io/minimind/

## 文件结构

- `index.html`：博客首页与文章列表。
- `lifelong-learning-agent/`：在线记忆实验、可切换的记录示例及源码导航。
- `minimind/index.html`：MiniMind 中文图解，含 9 幅内嵌 SVG。
- `assets/style.css`、`assets/favicon.svg`：首页样式与站点图标。
- `404.html`：未找到页面。
- `.nojekyll`：禁用 Jekyll 处理，直接发布静态资源。
- `robots.txt`、`sitemap.xml`：搜索引擎索引入口。

## 发布

仓库命名为 `jack1412.github.io`，在 Settings → Pages 中选择 Deploy from a branch，来源为 `main` 和 `/ (root)`。内容提交后由 GitHub Pages 自动部署。

## 本地预览

在仓库目录运行 `python3 -m http.server 8000`，浏览器访问 `http://localhost:8000/`。

## 添加文章

1. 新建目录，例如 `new-post/`，将文章保存为其中的 `index.html`。
2. 在首页文章区域添加标题、摘要、日期和链接。
3. 在 `sitemap.xml` 中添加文章的公开网址。
4. 提交到 `main`，等待 GitHub Pages 完成部署。

## 说明

文章注明固定源码版本和视觉参考来源。MiniMind 文中的参数数目来自结构计算，未运行模型权重或性能基准。文章使用 AI 辅助编写与制图，技术结论应结合链接中的原始源码核对。
