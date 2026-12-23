# 个人学术主页 (`username.github.io`)

专为 **清华大学高等研究院（IASTU）· 网络空间安全博士生** 定制的现代单页学术主页。采用 **毛玻璃卡片（Glassmorphism）+ 清华紫/深海蓝微光氛围 + 原生深浅色模式 + 中英双语一键切换** 设计，零外部框架与 CDN 依赖，国内校园网与国际访问均可秒开。

## 目录结构

```text
.
├── index.html                    # 主页骨架
├── data.js                       # 核心个人数据配置（修改信息只需改这个文件）
├── styles.css                    # 毛玻璃、卡片排版与深浅色主题样式
├── app.js                        # 页面渲染与交互逻辑（双语、筛选、BibTeX 弹窗等）
└── assets/                       # 头像与论文配图目录
    ├── avatar.jpg                # 个人证件/肖像照
    ├── favicon.svg               # 网站图标（盾牌安全主题）
    ├── paper-ndss27-apid.svg     # NDSS '27 异步信息分发与 BFT 矢量示意图
    └── paper-www26-npos.svg      # WWW '26 Polkadot NPoS 自私挖矿矢量示意图
```

---

## 1. 本地预览方法

本项目**零编译依赖**，无须安装 Node / Ruby / Jekyll：

* **方式一（最简单）**：直接在访达（Finder）中双击打开 `index.html` 即可在浏览器预览。
* **方式二（本地静态服务）**：在终端进入本目录运行：
  ```bash
  python3 -m http.server 8080
  ```
  随后在浏览器访问 `http://localhost:8080`。

---

## 2. 如何填入你的真实信息（只需 3 步）

1. **编辑 `data.js`**：
   * 修改 `profile` 中的姓名、导师姓名、本科院校、清华邮箱（`emailDisplay` 防爬虫显示 + `emailRaw` 一键复制）、Google Scholar / GitHub / ORCID 链接及个人简介。
   * 修改 `settings.highlightAuthors` 数组（填入你的英文名和中文名），论文列表中你的名字会自动**加粗并带主题色下划线**（自动兼容共同一作 `*` 标记）。
   * 在 `news`、`publications`、`education`、`experience`、`honors`、`services` 中替换为你自己的动态与成果。
2. **替换头像与简历**：
   * 将个人照片放到 `assets/avatar.jpg`，并在 `data.js` 中把 `avatar` 改为 `"./assets/avatar.jpg"`。
   * 将简历文件命名为 `cv.pdf` 放入 `assets/cv.pdf`（或在 `data.js` 的 `links` 中隐藏该按钮）。
3. **替换论文缩略图**：
   * 建议截取论文中的系统架构图（比例约 `16:9`），保存为 `.png` 或 `.jpg` 放入 `assets/`，在对应论文的 `image` 字段填入路径即可。

---

## 3. 部署到 GitHub Pages (`lei-xy24.github.io`)

1. 登录 GitHub（账号 `lei-xy24`），新建一个公开仓库（Public Repository），仓库名命名为：
   ```text
   lei-xy24.github.io
   ```
2. 在当前文件夹打开终端，初始化并推送代码：
   ```bash
   git init
   git add .
   git commit -m "feat: initial academic homepage"
   git branch -M main
   git remote add origin https://github.com/lei-xy24/lei-xy24.github.io.git
   git push -u origin main
   ```
3. 等待约 30～60 秒，直接访问 `https://lei-xy24.github.io` 即可看到你的线上学术主页。
