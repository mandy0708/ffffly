# Sketchbook 素材维护

## 本机素材与 Finder 蓝色标签

原始素材保留在官网主文件夹：

- `public/images/sketchbook-graphic`：平面作品。
- `public/images/sketchbook-motion&video`：动态与视频。
- Finder **蓝色标签**表示 With AI；**红色标签**表示视频（列表只展示封面，点击放大后播放）。可同时添加红色和蓝色。未标蓝的文件不会被自动推断为 AI。

修改素材或标签后，在本项目运行：

```sh
npm run sketchbook:sync -- /Users/zhangman/Development/homepage/public/images
```

需要本机安装 FFmpeg/FFprobe。同步读取标签与原始尺寸，生成网页媒体、视频封面与清单，不修改原文件。服务器只读取提交后的清单，不需要 macOS 标签或 FFmpeg。普通 build 不会重新扫描标签。

## 排序、封面与短循环

`lib/sketchbook-sources.json` 的数组顺序就是作品顺序。首次同步保留原有图片顺序，新文件追加；可手动移动数组项。删除作品时同时移除该项。

每项必须有 `form`（`graphic` 或 `motion`）和 `file`（源文件名），可选：

- `title`：显示/无障碍标题，默认文件名。
- `playback`：未打红标时，可用 `loop` 或 `video` 手动指定播放方式；红色标签优先。
- `poster`：与视频同目录的指定封面文件名；未指定时截取第 0.5 秒。

有红标的媒体始终作为点击播放的视频；无红标默认短循环，不再按时长判断。动态目录中的 GIF 会转换为可按视口暂停的循环视频。封面文件不会被额外当成一件作品。

`lib/sketchbook-media.json` 为同步生成的数据（包括蓝标、尺寸、时长、封面），请通过源配置与同步命令更新。

## 展示参数与入口

- 桌面动态行高：`lib/sketchbook-media.ts` 的 `MOTION_ROW_HEIGHT`，默认 400。
- 首页 AI 封面：`components/portfolio/work-cards.tsx` 顶部的 `aiPracticeCover` 导入。
- `/sketchbook` → Graphic，With AI 开关关闭。
- `/sketchbook?tag=motion&ai=1` → Motion & Video，With AI 开关开启。
- 图片与视频不显示 AI 角标；AI 信息只用于筛选。
- Work 原分类参数 `category` 保留，分类与作品数据未改。

- 图片与短循环动态仅保留轻微悬停放大，不打开弹窗；只有视频点击播放。
- Graphic 保留原始排序，仅 Mixed 第四张使用 `lib/sketchbook-media.ts` 的 `MIXED_OPENING_IMAGE`，让两种模式首屏有一张差异；动态作品仍严格按数据顺序。
- 瀑布流不再等待滚动触发显示，每列前三张提前加载，其余图片由浏览器懒加载。
