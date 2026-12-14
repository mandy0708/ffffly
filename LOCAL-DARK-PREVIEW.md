# 本地暗黑动效方案

基于当前线上提交 `67bb823`（V18）单独制作。未修改线上亮色版本，未发布。

- 分支：`codex/dark-orbit-preview`
- 本地地址：http://127.0.0.1:3012
- 开发预览：`npm run dev -- --webpack --hostname 127.0.0.1 --port 3012`
- 生产预览：`npm run build -- --webpack` 后运行 `npm run start -- --hostname 127.0.0.1 --port 3012`

首页中间保留个人介绍，8 张现有作品图片沿缓慢轨迹旋转，点击图片进入对应作品。右下角可暂停，键盘聚焦作品时也会暂停，遵循系统减少动态效果偏好。顶部导航为固定长胶囊，手机折叠菜单。内页沿用线上内容及布局，套用灰黑配色。

设计参考：用户提供的 WANNATHIS Motion Grid 图片环绕动效、UINice 导航截图。动画在本地实时运行，没有将用户素材上传至第三方。

待发布的 Corvane 及其他亮色调整仍在独立分支 `codex/corvane-project`，不包含在此线上基线预览中。
