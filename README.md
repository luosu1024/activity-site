# 融媒活动站 · 活动专题模板

一个纯静态、移动优先的活动专题站，用来长期发布和更新各类媒体活动、行业会议与品牌活动。

> 当前线上内容是**演示站点**：首页「融媒活动站」+ 演示专题「2026 全媒体融合创新大会」。
> 页面中的活动、日期、机构、嘉宾、媒体、成果与数据均为虚构示例，不代表任何真实活动。

## 线上地址

- 门户首页：<https://rongmei-activity.go.altare.global>
- 演示专题：<https://rongmei-activity.go.altare.global/events/2026-fusion/>
- GitHub 仓库：<https://github.com/luosu1024/activity-site>

当前部署在 Altare App Hosting（Free 方案，Los Angeles / 美国洛杉矶区域），仓库 `main` 分支有推送即自动部署。

## 目录结构

```text
activity-site/
├─ index.html                    活动总入口（门户）
├─ assets/
│  ├─ tokens.css                 设计变量：色彩、字体、圆角、间距
│  └─ site.css                   门户页样式
├─ events/
│  └─ 2026-fusion/               一场活动的独立目录
│     ├─ index.html              活动专题页（独立 URL）
│     ├─ event.css               专题页样式（纯 CSS 视觉，无外部图片）
│     └─ event.js                交互：议程切日、海报滑动、阅读进度、入场动效
└─ README.md
```

没有构建步骤、没有 npm 依赖、没有外部字体/图片/CDN。浏览器直接打开即可预览，上传到任意静态托管即可使用。

## 当前功能

**门户页 `/`**

- 品牌首屏、手机专题 CSS 预览、滚动字带；
- 当前活动大卡片，直达专题；
- 站点能力与「准备内容 → 生成新场次 → 推送上线」流程说明；
- 响应式布局，支持键盘焦点与减少动效偏好。

**演示专题 `/events/2026-fusion/`**

- 深色大会主视觉 + 纯 CSS 海报 + 关键数据条；
- 吸顶导航、阅读进度条、当前板块高亮、回到顶部；
- 大会焦点、现场实况（直播位/图文滚动）、会议议程（两天可切换）；
- 四场专题研讨、六位示例嘉宾横向滑动；
- 精彩图集（CSS 视觉图位）、四张主题海报（左右滑动/按钮翻页）；
- 成果发布列表、媒体聚焦卡片；
- 演示按钮会弹出说明，提示正式活动时如何替换；
- 支持 `prefers-reduced-motion`，触屏与桌面均可用。

## 怎么发布一场新活动

1. 复制 `events/2026-fusion/` 为新的英文目录，例如 `events/2026-annual/`。
2. 替换 `index.html` 中的文字、日期、地点、议程、嘉宾、报道标题等内容；同时修改 `<title>`、meta description、OG 标题。
3. 替换视觉：目前图集/海报/头像均为 CSS 示例。正式活动可将 `.shot` 改为真实图片，把图片压缩为 WebP/JPEG 后放到 `events/<slug>/assets/`；主视觉建议宽 ≤ 1080px。
4. 在根目录 `index.html` 的「当前专题」区把链接改为新场次地址，活动结束后移到「往期」或在门户保留归档入口。
5. `git push` 到 `main`，Altare 自动部署；先在手机与微信内验证，再对外发布。

> 原则：每场活动使用独立固定链接，旧活动不覆盖、不删除；活动前检查所有占位示例文字是否已替换，避免把虚构内容当成真实活动发布。

## 本地预览

直接双击根目录 `index.html` 即可。若需要本地 HTTP 服务：

```powershell
# 在 activity-site 目录下
python -m http.server 8080
# 打开 http://127.0.0.1:8080/
```

## 部署

- 代码托管：GitHub `luosu1024/activity-site`（`main` 分支）。
- 托管：Altare App Hosting → Static site，推送自动部署，HTTPS 地址由 Altare 提供。
- 线上默认地址：`https://rongmei-activity.go.altare.global`。
- 启动命令沿用 Altare 的 `serve` 根目录托管，但必须去掉 `-s` 参数，否则子目录页面会被回退到根 `index.html`。
- 无需在仓库中配置任何密钥或账号信息。
- 演示阶段两页均设置了 `noindex,nofollow`，`robots.txt` 也禁止抓取；正式内容上线时记得移除这些限制。

## 关于微信与正式发布

- 本站为纯静态 HTTPS 站点，可在微信内置浏览器打开；但是否被运营商网络或微信风控拦截不由本仓库控制。
- 默认建议先用 Altare 提供的测试地址做小范围验证；正式大型活动建议使用自有备案域名与国内稳定托管。
- 想要自定义微信分享卡片，需要已认证公众号、JS-SDK 安全域名及后端签名接口，目前未实现。
- 当前报名、投票、抽奖、留言等需要后端的交互均未实现；页面上的相关按钮只是演示提示。
