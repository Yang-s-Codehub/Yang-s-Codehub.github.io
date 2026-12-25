# 网站部署说明

本目录是 GitHub Pages 站点的完整内容。站点为纯静态页面，无需构建，推送到 `main` 分支后由 GitHub Pages 自动发布。

## 目录结构

```
./
├── app-ads.txt                   AdMob 验证文件
├── README.md                     本说明
├── index.html                    门户首页（应用列表）
├── assets/
│   ├── style.css                 全站样式（配色、排版、动效）
│   ├── lang.js                   中英切换脚本
│   ├── motion.js                 滚动揭示动效（渐进增强）
│   ├── hero-zh.png               应用页主视觉（中文）
│   └── hero-en.png               应用页主视觉（英文）
└── Calcuverse/
    ├── index.html                应用介绍页
    ├── privacy.html              隐私权政策（精简版）
    └── terms.html                服务条款（精简版）
```

站内不存放截图和完整法律文档，避免仓库体积膨胀：

- 截图直接引用应用仓库的 raw 地址：
  `https://raw.githubusercontent.com/Yang-s-Codehub/Calcuverse/main/screenshots/<文件名>`
- 每种截图有中英两个版本，后缀为 `.zh-CN.png` / `.en.png`；页面通过 `data-zh-src` / `data-en-src` 随语言按钮切换。
- 完整法律文档（Markdown）链接到：
  `https://github.com/Yang-s-Codehub/Calcuverse/blob/main/legal/<文件名>`
- 只有 `assets/hero-*.png` 保留在本地，因为应用仓库里没有对应图片。

## 样式与动效

- `assets/style.css` 采用深石板底色、薄荷青强调色与暖琥珀点缀，配细网格纹理。调整配色只需改 `:root` 里的 CSS 变量。
- `assets/motion.js` 负责滚动揭示：进入视口的卡片、功能区与截图项依次浮现。它是渐进增强的——脚本未加载时内容照常显示；系统开启「减少动态效果」时自动关闭动效。
- 新增页面若要参与滚动揭示，给对应元素加 `.section` / `.card` / `.feature` / `.gallery figure` 或 `.dl` 即可，无需改动脚本。

## 以后新增应用

1. 在根目录新建文件夹，例如 `NewApp/`，放入 `index.html`（可复制 `Calcuverse/index.html` 改造）。
2. 截图放在该应用自己的代码仓库里，页面用 raw 地址引用（见上方说明），不要复制进本站点。
3. 在根 `index.html` 的 `.cards` 中复制一张卡片，修改链接、标题、描述；卡片图片同样用 `data-zh-src` / `data-en-src` 支持双语。
4. `app-ads.txt` 不需要改动。

引用其他仓库的图片时，注意 GitHub 的访问策略：`raw.githubusercontent.com` 是 CDN，适合放图片；但如果某个仓库将来转为 Private，这些图片会立即 404。

## 本地预览

在本目录运行：

```bash
python3 -m http.server 8777
# 浏览器打开 http://127.0.0.1:8777/
```

语言切换：右上角 EN / 中 按钮，或 URL 加 `?lang=en` / `?lang=zh` 强制指定。
