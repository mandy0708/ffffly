# 官网部署

正式地址为 https://zhangman.net ，www.zhangman.net 也指向同一服务。2026-11-26 起由阿里云中国香港 ECS 提供服务。

- 公网地址为 47.243.51.187。
- 网站目录为 /srv/homepage/app，服务账号为 homepage。
- Node.js 24 运行 Next.js，通过 Nginx 提供 HTTPS。
- systemd 服务为 homepage 和 nginx，均已启用开机启动。
- 证书由 Certbot 管理，homepage-certbot-renew.timer 每天检查两次。
- 根域名 A 记录指向 47.243.51.187，www 的 CNAME 指向 zhangman.net。
- Vercel 保留原部署。推送 GitHub 不会自动更新香港 ECS，需要继续部署服务器。
- 当前服务器按月订阅，控制台显示到期时间为 2026-12-26 23:59:59，手动续费。

## 后续发布

通过本地私钥连接 root@47.243.51.187。在服务器中使用 homepage 账号拉取已经推送至 GitHub main 的代码，在 /srv/homepage/app 安装依赖并构建。构建期间应先备份现有 .next 目录，或在独立发布目录构建成功后再切换，避免影响正在运行的版本。构建验证通过后重启 homepage 服务，核验首页、作品页、About、Sketchbook、/ycard 和 /metacircle.html，再按 VERSIONS.md 登记版本并推送版本标签。

私钥保留在本机，已由 .gitignore 排除。

## 2026-11-26 连接排查

旧 IP 8.218.111.50 国内大面积超时，已更换为 47.243.51.187。定向 HTTPS 测试电信 90/95、联通 88/91、移动 14/98、海外 45/45 成功。移动直连 HTTP 96/98 收到 404 响应，证明多数移动节点可达服务器，但 HTTPS 问题尚未解决，不能宣称全国完全恢复。

## 2026-12-12 V17 发布与图片诊断

当前运行目录 /srv/homepage/releases/filter-69e8f36，由 /etc/systemd/system/homepage.service.d/release.conf 指定，原 app 目录保留回滚。后续请以 systemctl cat homepage 显示的运行目录为准。

美植葆详情页 11 张原图合计 11.5 MiB，画廊使用原生 img，未按屏幕生成缩图。04.jpg 实测 1,977,224 字节、14.49 秒、136,485 B/s，与 1 Mbps 带宽相符。同图经 Next 图片优化接口 w=1080&q=75、WebP 后 53,444 字节、1.93 秒。当前仅上线选中文字修复，图片优化尚未改动。

## 2026-12-12 V18 响应式图片

当前运行目录 /srv/homepage/releases/gallery-67bb823，由 homepage.service.d/release.conf 指定。上一版本 filter-69e8f36 保留，可切换该配置回滚。质量白名单为 75/85，详情图使用 85；prebuild 自动生成 lib/gallery-image-dimensions.json，使用开发依赖 sharp 读取原始尺寸。Next 图片优化结果保存在运行目录 .next/cache/images，后续发布可保留此缓存以减少首次生成等待。

正式域名样本 meizhibao-branding/04.jpg 在 w=1080&q=85、Accept:image/webp 下为 87,346 字节，实测 1.08 秒；原图 1,977,224 字节，原测 14.49 秒。仅为该样本及本次网络结果，不代表所有图片固定速度。14 个公开作品详情页及 4 个主要页面返回 200；3 个 hidden 作品返回 404 符合既有规则。

## 2026-12-14 V19 暗黑版

当前运行目录 /srv/homepage/releases/dark-58d11b3，上线提交 58d11b3。保留 V18 目录 gallery-67bb823 与 release.conf.v18 可回滚。依赖复用 V18 node_modules，图片缓存使用硬链接保留。

保留原布局，新增暗黑配色、Portfolio 四图轮播、电话与邮箱复制提示、联系入口悬停色；Capabilities 恢复白色悬停。主页、Work、About、Sketchbook、ycard、metacircle.html 与作品详情 HTTPS 检查通过。

## 2026-12-14 V20 发现东北创业案例

当前运行目录 /srv/homepage/releases/project16-f2c07b0，上线提交 f2c07b0。保留 dark-58d11b3 与 release.conf.v19 可回滚。新项目 /work/northeastern-choice-branding 接入16张响应式图片；正式正文、主要页面与图片优化接口检查通过。

## 2026-12-14 V21 项目介绍分组

当前运行目录 /srv/homepage/releases/intro-5e6adcb，上线提交 5e6adcb。发现东北介绍使用三组圆点列表，正式正文验证通过。保留 project16-f2c07b0 与 release.conf.v20 可回滚。

## V22 联合创始人身份更正

当前运行目录 /srv/homepage/releases/cofounder-d8ad972，实际提交 0815202。复用此前未启用的构建目录。保留 intro-5e6adcb 与 release.conf.v21 可回滚。正式正文验证通过。

## 2026-12-15 V23 Sketchbook 与 AI 入口

当前运行目录 /srv/homepage/releases/sketchbook-335fc8f，实际上线提交 335fc8f。保留 cofounder-d8ad972 与 release.conf.v22 可回滚，复用既有依赖及图片缓存。Work 与 Sketchbook 按请求参数服务端渲染，点击筛选通过 History API 更新 URL，无需整页刷新。

素材同步说明见 SKETCHBOOK.md；Finder 蓝标在本机写入清单，Linux 仅使用生成后的媒体与 JSON，不需要 FFmpeg。当前50张图片、4个视频，共22件 With AI。正式9种筛选、首页AI入口、视频Range 206和封面优化均验证通过，About、ycard、metacircle.html与既有项目回归200。

## 2026-12-15 V24 AI 开关与红标视频

当前运行目录 /srv/homepage/releases/ai-switch-f790cd6，实际提交 f790cd6。保留 sketchbook-335fc8f 与 release.conf.v23 可回滚。

Finder 红标优先将视频标记为点击播放，蓝标继续决定 With AI，不再按时长划分。当前55件素材、22件AI，其中MetaCircle_logo和HARBIN为视频封面模式。AI角标移除，动态行居中，首页猫图与独立星芒开关上线；四种筛选、主要页面及猫图资源验证通过。

## 2026-12-15 V25 Sketchbook 交互调整

当前运行目录 `/srv/homepage/releases/sketchbook-bd4bf44`，实际上线提交 `bd4bf44`。保留 `ai-switch-f790cd6` 与 `release.conf.v24` 可回滚，复用依赖及图片缓存。55 件素材中 21 件 With AI；校招图取消 AI，两个视频标注「创作中」。构建及类型检查通过，正式主要页面与四种筛选 HTTPS 200，校招图排除与两处视频标签验证通过。

## 2026-12-19 V26 双语作品集

当前运行目录 `/srv/homepage/releases/bilingual-5242ea1`，实际提交 `5242ea1`。保留 `sketchbook-bd4bf44` 与 `release.conf.v25` 可回滚，沿用依赖及图片缓存。

地区判断使用 Nginx 覆盖的 `X-Real-IP`（已核验 `$remote_addr`），服务器 Country 服务连通。手动 cookie 优先，其次 CN/HK/TW 中英混合、其他已识别地区英文，未知时按浏览器语言。服务端首次渲染对应语言，主要页面改为动态渲染。

服务器构建、类型检查、22个英文页面与中文文案验证通过；五地区模拟 IP 与浏览器冲突时默认语言通过；正式浏览器切换中文与刷新记忆通过；原独立名片工具回归正常。手机工具卡内框按内容高度、五条奖项名称统一左对齐。

SSH ED25519 主机指纹与此前会话记录一致：`SHA256:rVusxfyrT9Oas2GVRzKddDIkfV3Ojzuvx5bZfNjjflE`。临时 known_hosts 缺失时须按该指纹核对，不能关闭主机密钥检查。

## V27 Sketchbook 素材更新

当前运行目录 `/srv/homepage/releases/media-38d130d`，实际提交 `38d130d`。保留 `bilingual-5242ea1` 与 `release.conf.v26` 可回滚，复用依赖和图片缓存。

新增2张平面图片置于前排，MetaCircle 视频替换为10秒竖版；同步6张既有图片内容、3处原文件改名及 Finder 标签（Gif about me 已为蓝标）。清单为52张平面、5件动态与视频，共22件 With AI；所有57件素材均有英文名称。替换后的生成资源使用新地址，清理不再引用的旧生成资源，保留本地原始素材。

服务器构建和类型检查、中英文各4种筛选、新图及封面200、两张新图响应式优化200、视频Range 206验证通过；正式浏览器视频readyState 4、时长10秒、播放中且无错误。
