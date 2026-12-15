# Sketchbook 素材维护

## 本机素材与 Finder 蓝色标签

原始素材保留在官网主文件夹：

- `public/images/sketchbook-graphic`：平面作品。
- `public/images/sketchbook-motion&video`：动态与视频。
- Finder **蓝色标签**表示 With AI，多色标签中包含蓝色也有效。未标蓝的文件不会被自动推断为 AI。

修改素材或标签后，在本项目运行：

```sh
npm run sketchbook:sync -- /Users/zhangman/Development/homepage/public/images
```

需要本机安装 FFmpeg/FFprobe。同步读取标签与原始尺寸，生成网页媒体、视频封面与清单，不修改原文件。服务器只读取提交后的清单，不需要 macOS 标签或 FFmpeg。普通 build 不会重新扫描标签。

## 排序、封面与短循环

`lib/sketchbook-sources.json` 的数组顺序就是作品顺序。首次同步保留原有图片顺序，新文件追加；可手动移动数组项。删除作品时同时移除该项。

每项必须有 `form`（`graphic` 或 `motion`）和 `file`（源文件名），可选：

- `title`：显示/无障碍标题，默认文件名。
- `playback`：`loop` 短循环或 `video` 长视频，覆盖自动判断。
- `poster`：与视频同目录的指定封面文件名；未指定时截取第 0.5 秒。

自动判断阈值在 `scripts/sketchbook-sync.cjs` 的 `AUTO_LOOP_MAX_SECONDS`，默认 20 秒。封面文件不会被额外当成一件作品。

`lib/sketchbook-media.json` 为同步生成的数据（包括蓝标、尺寸、时长、封面），请通过源配置与同步命令更新。

## 展示参数与入口

- 桌面动态行高：`lib/sketchbook-media.ts` 的 `MOTION_ROW_HEIGHT`，默认 400。
- 首页 AI 封面：`components/portfolio/work-cards.tsx` 顶部的 `aiPracticeCover` 导入。
- `/sketchbook` → Graphic + All。
- `/sketchbook?tag=motion&ai=1` → Motion & Video + With AI。
- Work 原分类参数 `category` 保留，分类与作品数据未改。
