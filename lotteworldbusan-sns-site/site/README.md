# SNS 계정 분석 리포트 · Lotte World Busan

纯静态网站：不需要服务器、数据库或构建步骤，把整个文件夹上传到任意静态托管就能对外访问。
정적 웹사이트입니다. 폴더 전체를 정적 호스팅에 올리면 바로 외부 공개됩니다.

## 文件结构 / 파일 구조

```
site/
├── index.html          页面结构（入口）
├── css/style.css       全部样式
├── js/data.js          乐天世界釜山 4 个渠道的快照数据、诊断文案、中韩文案
├── js/refs.js          多平台对标数据（韩/中/日 16 条）
├── js/app.js           页面逻辑：打分、渲染、标签切换、语言切换
├── assets/favicon.svg  浏览器标签图标（M）
├── assets/og-image.png 分享到 KakaoTalk / 微信 / Slack 时的预览图
└── README.md
```

另附 `sns-insight-standalone.html`：所有内容合并为一个文件，双击即可离线打开，适合作为投标附件。

## 部署方法（任选其一，均免费）

**A. Netlify Drop（最快，约 1 分钟，无需写代码）**
1. 打开 https://app.netlify.com/drop
2. 把整个 `site` 文件夹拖进去 → 立即得到 `xxxx.netlify.app` 网址
3. 注册账号后可在 Site settings 里改名或绑定自有域名

**B. Vercel**
1. https://vercel.com → Add New → Project → 上传或连接 GitHub 仓库
2. Framework 选 “Other”，无需构建命令，Output 目录填 `site`（或直接上传 site 内容）

**C. GitHub Pages**
1. 新建仓库，把 `site` 里的文件放到仓库根目录
2. Settings → Pages → Branch 选 `main` / `root` → 保存，网址为 `用户名.github.io/仓库名`

## 上线后建议修改

- **分享预览图**：`index.html` 里 `og:image` 现在是相对路径。部署后改成完整网址，例如 `https://你的域名/assets/og-image.png`，KakaoTalk / Facebook 才能稳定显示预览图。
- **公司名称**：左上角 logo 文字在 `index.html` 里搜索 `class="blob">M`；底部版权搜索 `Copyright © 2026 M.`。
- **更新数据**：只需改 `js/data.js`（自有 4 个渠道）和 `js/refs.js`（对标账号/内容），数字改完刷新即可。快照日期在 `data.js` 第一行 `SNAP`。

## 注意

- 页面数据为 2026-11-21 未登录状态下读取的公开主页数据，并非实时抓取；输入未收录的账号会提示“需接入 API”。
- 正式做实时分析需要接入 Instagram Graph API / Meta Pages API 等官方接口（需要后端与账号授权）。
- 字体从 Google Fonts 加载；中国大陆访问可能较慢，页面会自动回退到系统字体，不影响显示。
