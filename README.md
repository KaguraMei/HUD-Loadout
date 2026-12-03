# EndfieldHUD · INH3NU 与 Eno3D 角色配装

纯前端静态站点：用 Three.js 渲染角色与环盘，`server.js` 只是本机静态文件服务器，`prepare-*.py` 只在生成 GLB 时用一次。放到任何静态托管（GitHub Pages、Cloudflare Pages、Vercel）都能直接跑，见[部署到 GitHub Pages](#部署到-github-pages)。

双击 `Start-Loadout.cmd` 打开本机网页。首次从 ZIP 解压运行需要 Node.js、Python 3 和本机的 INH3NU 模型。脚本优先读取下面的材质修复版，生成 `assets/inh3nu-material-preview.glb`。只有旧模型时，脚本会读取上一级目录的原始 GLB。已生成本地副本时，启动只需要 Node.js。模型路径不同或模型有更新时，在项目目录运行下列命令。

```powershell
python prepare-avatar.py "C:\Models\INH3NU_Blender_v1\_threejs_export\INH3NU_Blender_v1_materialfix.glb"
node server.js
```

打开终端显示的地址，默认是 http://127.0.0.1:8773/。显示副本沿用所选 GLB 的完整材质定义、20 个网格、5 套蒙皮、形态键和 5 条动画片段。材质修复版包含 19 个底色贴图绑定和 13 个环境遮蔽贴图绑定。装有 Pillow 时，显示副本的贴图最长边为 1024 像素。

## 旧城东街漫步

双击 `Start-City.cmd`，或在项目根目录执行 `node server.js --city --open`。静态服务器的街区入口为 [city/index.html](city/index.html)。WASD 移动，Shift 慢跑，拖动环视，方向键也可以前进和转向。触屏可使用左下方向键与右下配装按钮。

同组设备连到同一局域网后，可在项目根目录执行 `node server.js --city --lan=<本机无线或有线网卡的IPv4地址>`，把终端打印的地址发给组员。运行期间保持服务开启。默认启动方式仍使用本机回环地址。

普通步行使用 MotionSmith 向前行走 Take 3，慢跑使用向前慢跑 Take 2。Eno3D 装有步枪时改用持枪行走 Take 1，加速后步枪挂回背部，减速时重新拿起。三种步态都取自原动作中连续落脚的片段。

按 E 停步抬腕，在投影里的左侧名册切换 INH3NU 和 Eno3D，右侧按钮直接改变街上角色的穿戴。按 E 或 Esc 收起，再次移动时沿用新装备。角色、材质和配件来自与独立配装页共用的文件，每位角色的装备独立保存。

街区采用 dasy444 的 [Abandoned City Street for Games](https://sketchfab.com/3d-models/abandoned-city-street-for-games-0232bce6a27d477c947b6ef4e985fff2)，作者在 GLB 中注明 [Sketchfab Standard](https://sketchfab.com/licenses)。运行文件位于 `assets/environments/abandoned-city-street.glb`，内含地表、建筑、围栏和原始贴图。角色按地表高度行走，建筑几何同时用于角色碰撞、相机避障和腕部投影遮挡。

街区采用 R3F，腕部面板用 Three.js CSS3DRenderer 展示同源配装页并连接当前角色。已包含浏览器运行用的构建文件。修改街区源码后，在 `city` 目录执行 `npm ci` 和 `npm run build`。

## 试穿原模型部件

桌面左侧前两个入口切换 INH3NU 和 Eno3D，竖屏使用配装栏顶部的角色按钮。Eno3D 在首次选中时载入，同页再次切换会使用缓存。每个角色独立保存配装。点击角色档案可查看当前人员的登记照和虚构履历。

启动脚本从 `C:\Models\Eno3D_export\Eno3D_assembled_webp.glb` 复制第二个角色到 `assets/eno3d-assembled.glb`。模型在其他位置时，可手动将装配版 GLB 复制到这个目标路径。Eno3D 的 24 个条目包括一款常驻发型和 23 件可操作配件。INH3NU 的马尾也会自动保留。

Eno3D 可从「基础穿戴」和「外勤搭配」开始试装。头盔和帽子使用狼剪自带的适配形态。步枪和手枪各使用独立的右手挂点，同一时间握持一件。选择 LPVO 会装上步枪，换回手枪时会卸下镜组。「装具配色」包含原装和三个来源方案。A 型、B 型和 RP 型取自 `variant_materials.json` 的相应场景，每种移植 14 个材质槽的底色图与颜色，保留 GLB 中的法线等通道。使用的是装配版已有网格。独立零件库和 Unity 着色器的其余效果另存于源工程。

### INH3NU

点右侧名称可以装上或卸下该部件。狐面和星形面罩共用面部位置，切换其中一件会卸下另一件。右侧滚轮、拖动和上下箭头可访问后续选项。拖动角色可看背面；竖屏可在下方直接切换部位和配件。

| 部位 | 原模型可选件 |
| --- | --- |
| 头饰 | 马尾、狐面、星形面罩 |
| 穿戴 | 旗袍、束带、便鞋 |
| 接口 | USB-C 项圈、USB-C 尾缆、侧挂框架 |
| 携行 | 挂罐、桩击组件、刀具、刀鞘 |

「基础穿戴」和「接口搭配」是网页为方便试穿提供的组合。搭配会保存到当前浏览器。本体服饰使用原蒙皮，独立道具沿用原网格。刀柄装在左掌，桩击握柄装在右掌，刀鞘装在髋部。这些手持位置是本预览的装配选择。

## 查看动作

选择「接口搭配」并拖动角色转向，可以看到项圈上的两根线和髋部组件的三根线随动作摆动。线缆使用定长约束、重力和阻尼，每个物理步长为 1/120 秒。插座跟随角色，线身使用躯干、大腿和地面的简化碰撞。切换动作或跳帧会重置线缆惯性。

角色进入配装时处于待机。待机、行走、慢跑和举物待机循环播放。坐地和倒地保持最后一帧，自拍、取物和伸手交互在结束后过渡回待机。拖动时间条可定位，松开后继续播放。前后帧按钮可以停在指定帧。系统启用减少动态效果时，可手动逐帧查看。

- **原生 Take** 包括身体、桩击组件、马尾、项圈和尾缆。它们的原始旋转、位移和缩放轨道均保留。五条片段内各轨道的首尾及中间关键帧数值相同，因此拖动时间条时姿势保持静止。
- **外部动作** 包括待机、步行、慢跑、桌面取物、伸手交互和举物待机。「举物待机」使用 `Idle_Torch_Loop`，预览时装上原模型刀具。另两项道具交互来自 `PickUp_Table` 和 `Interact`。这些都是已有动作的骨架重定向。
- **MotionSmith 本地动作** 从 `C:\Models\INH3NU_Blender_v1` 读取以 `MotionSmith_` 开头的 Manny 骨架 GLB。双击启动脚本会更新动作列表，也可以在项目目录运行 `python prepare-motions.py "动作所在目录"` 后刷新网页。本次导入的四项是自拍、坐地、向前行走和腹部受击倒地。网页以下载文件中的 T 姿势校准手指和身体骨骼，保留髋部升降和角色转向，扣除根节点水平行程，让动作留在展示台上。

## 工程与来源

左侧「角色档案」、左下机体名牌和竖屏的同名按钮均可打开档案。按 Esc 或点「关闭」返回配装。迟汐、北环通信所及交班记录为本页面的虚构设定，登记照来自本机 INH3NU 模型的 WebGL 渲染。

[equipment.js](equipment.js) 记录中文名称、原始节点名及道具握点。[avatar.js](avatar.js) 装配网格和播放片段。[retarget.js](retarget.js) 根据两套骨架的绑定姿势转换 Quaternius 关键帧。[watch.js](watch.js) 以原图集的完整左右底板绘制后续滚动行，使用原 HUD 视口裁剪。

角色和配件来自本机 GRAYMORE+ 的 INH3NU。ZIP 提供网页和生成脚本，模型由本机生成。环盘、字体、图标和视差曲线来自既有 EndfieldHUD 项目。[HUD 素材说明](notices) · [Three.js 许可](vendor/LICENSE)

外部骨骼动作取自 Quaternius 的 Universal Animation Library Standard，使用 CC0 1.0。随包的 `assets/quaternius-ual.glb` 包含所用的六条源动作及其源骨架。[作者页面](https://quaternius.com/packs/universalanimationlibrary.html) · [所用 Standard 版本](https://github.com/J-Ponzo/gltf-universal-animation-library/tree/e24c23cf2a1323488a3faa226ea7ea21f644b73e) · [许可](notices/Quaternius-UAL-CC0.txt)

## 部署到 GitHub Pages

站点全部使用相对路径（`./assets/…`、`./vendor/…`、`new URL(…, import.meta.url)`），没有根路径引用，因此放在仓库子路径 `https://<用户名>.github.io/<仓库名>/` 下即可运行，不需要改代码。首次部署后地址形如 `https://<用户名>.github.io/EndfieldHUD-Loadout/`。

**仓库体积**：`assets/inh3nu-material-preview.glb`（约 44 MB）必须进仓库，其余两份 GLB（`inh3nu-native.glb`、`inh3nu-preview.glb`）是生成过程中的中间产物、网页运行时不加载，已由 `.gitignore` 排除，合计省下约 52 MB，仓库约 62 MB。单个文件 44 MB 在 GitHub 100 MB 硬限制以内，但会触发 50 MB 提示。

**步骤**

1. 新建空仓库（不要勾选 README / .gitignore / License），名称即 URL 用的仓库名。仓库要 **public**，私有仓库开 Pages 需要付费计划。
2. 推送本目录（GitHub Desktop 直接用 Publish repository 也一样）：

   ```powershell
   git remote add origin https://github.com/<用户名>/<仓库名>.git
   git push -u origin main
   ```

3. **先启用 Pages，再等构建**：仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。这一步必须在工作流跑之前做完，否则 `actions/configure-pages` 会因为拿不到 Pages 站点记录而直接失败（见下面的 FAQ）。
4. 启用后到 Actions 页对失败的 run 点 **Re-run all jobs**，或再推一个 commit。首次约 1–2 分钟出 `https://<用户名>.github.io/<仓库名>/`。

想改用分支发布（不用 Actions、不传 artifact，68 MB 仓库更省事）：Source 选 **Deploy from a branch** → `main` / `/ (root)`，根目录的 `.nojekyll` 会让 Pages 跳过 Jekyll 直接原样发布。此时应删除 `.github/workflows/pages.yml`，否则每次 push 都会多出一次注定失败的工作流。

**常见错误**

| 报错 | 原因 | 处理 |
| --- | --- | --- |
| `HttpError: Not Found - .../pages#get-a-apiname-pages-site`<br>`Get Pages site failed. Please verify that the repository has Pages enabled` | 仓库还没在 Settings 里启用 Pages，`GET /repos/{owner}/{repo}/pages` 返回 404 | 按上面第 3 步把 Source 设为 GitHub Actions，再 Re-run |
| 同上（想用 `enablement: true` 自动启用） | 该参数明确要求 GitHub App 或 PAT，`GITHUB_TOKEN` 无权创建 Pages 站点 | 手动启用；或给 `configure-pages` 传一个带 `pages:write` 的 PAT secret |
| `Node.js 20 is deprecated ... forced to run on Node.js 24` | 旧版 action 的运行时被强制升级，只是警告 | 本仓库已固定 `checkout@v7` / `configure-pages@v6` / `upload-pages-artifact@v5` / `deploy-pages@v5`，全部 node24 |
| 部署产物里丢了 `.nojekyll` | `upload-pages-artifact` 默认排除所有点文件 | 工作流里已设 `include-hidden-files: true` |

**首屏成本**：第一次打开会拉 44 MB 模型 + 15 MB 环盘帧图，共约 62 MB。Pages 软限是每月 100 GB 流量，相当于每月约 1600 次首次访问。想压小体积，可只把贴图从 PNG 转 WebP（不改代码，浏览器原生解码）：

```powershell
npx --yes @gltf-transform/cli@4 webp assets/inh3nu-material-preview.glb assets/inh3nu-webp.glb
```

实测 44.6 MB → 26.2 MB（这一步只换贴图编码，几何、蒙皮、形态键、动作轨道全部保留）。确认画面无误后再覆盖原文件并提交。不要用 Draco 压缩：`vendor/loaders/GLTFLoader.js` 没有配套 `DRACOLoader`，压缩后的文件会加载失败。
