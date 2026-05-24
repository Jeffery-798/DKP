# 星际公民-华夏舰队 DKP 系统

这是一个纯静态网站，可以直接上传到 GitHub 并使用 GitHub Pages 部署。

## 文件入口

- `index.html` 是网站首页
- `styles.css` 是界面样式
- `app.js` 是系统逻辑
- `assets/` 是图片资源

## 重要：图片必须保留文件夹结构

不要把图片一张一张上传到仓库根目录，否则网站会找不到图片。

必须保持下面这种结构：

```text
index.html
styles.css
app.js
assets/
  brand/
    huaxia-logo.PNG
  rewards/
    ASD驱动器.PNG
    JS400.PNG
    ...
```

如果使用 GitHub 网页上传，建议直接把整个 `DKP` 文件夹里的所有内容一起拖进去，确保 `assets` 文件夹也被上传。

## GitHub Pages 部署

1. 新建一个 GitHub 仓库。
2. 上传本文件夹内所有文件，必须包含完整的 `assets` 文件夹。
3. 进入仓库 `Settings`。
4. 打开 `Pages`。
5. Source 选择 `Deploy from a branch`。
6. Branch 选择 `main` 和 `/root`。
7. 保存后等待 GitHub 生成网址。

## 默认账号

所有默认密码都是 `123456`。

- 舰队长：`commander`
- 副舰队长：`deputy`
- 策划部部长：`planning`
- 后勤部部长：`logistics`
- 战斗部部长：`combat`
- 人事部部长：`hr`
- 宣传部部长：`media`
- 外交部部长：`diplomacy`
- 接待部部长：`reception`

## 注意

当前版本使用浏览器本地存储保存数据，适合单机或同一浏览器使用。多人跨设备实时同步需要后端数据库。
