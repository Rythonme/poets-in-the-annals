# GitHub Pages 公开站发布与合规清单

> 目标：100 人数据齐备并通过合规复核后，把本地静态站发布为公开可访问站点。当前仓库仍为 PRIVATE，未开 Pages。

## 一、发布前检查（2026-11-30 复核结果详见 `docs/COMPLIANCE_REVIEW.md`）

- [x] 人物数达到 100，且校验脚本输出 `ERRORS 0`（100 人 / 581 节点 / 149 地点 / 8 比较）
- [x] 所有节点的出处、置信度、异说字段完整（581 节点均有出处；A 193 / B 271 / C 117）
- [x] 地图服务商合规：仅腾讯 GL JS；前端无明文 Key；GCJ-02；无 OSM / Google / Mapbox
- [x] 页面常驻「历史政区与疆域为示意性复原」说明，且页面内可展开「数据来源与许可」
- [x] 政权并立与异族政权节点标明归属：149 处地点全部有 `regime` 与置信度字段
- [x] 第三方许可说明齐备：chinese-poetry（MIT）、CHGIS / Hartwell（学术非商用）、DataV GeoJSON（仅本地参照）
- [x] README 与 LICENSE 已随仓库公开；许可证名称已统一为「史笔诗心 · Poets in the Annals」
- [x] 未包含任何未经授权的整站复制内容
- [ ] **上线阻塞项**：将 `index.html` 中 WorkBuddy 本地代理占位符替换为公开站服务端代理地址（见第三节）
- [ ] **上线阻塞项**：`gh auth refresh -s workflow` 后补入 Pages workflow，并复核 Key 不进入前端

## 二、仓库与 Pages 配置

1. 私有仓库已建：https://github.com/Rythonme/poets-in-the-annals （中文名「史笔诗心」，英文名 **Poets in the Annals**，`main` 分支已完成首次提交）。**当前为 PRIVATE，未开 Pages**；深度补齐与合规复核通过后再转公开、开 Pages。
2. 将工作区文件提交到默认分支（`main`）。站点为纯静态，无需构建。
   - 注意：`.github/workflows/pages.yml` 目前仅在本地保留、已被 `.gitignore` 忽略。原因是首次推送时 OAuth 令牌缺 `workflow` scope，GitHub 拒绝上传 workflow 文件。上线时先执行 `gh auth refresh -s workflow` 补齐权限，再 `git add -f .github/workflows/pages.yml` 提交。
3. 仓库 Settings → Pages → Build and deployment：
   - Source：`GitHub Actions`（推荐，见下方 workflow）或 `Deploy from a branch` → `main / root`。
4. 如使用自定义域名，在 Pages 设置中绑定，并在域名商配置 CNAME；同时提交仓库根目录 `CNAME` 文件。
5. 公开站地址固定后，更新 README 与设计方案中的在线链接。

### 推荐 workflow（`.github/workflows/pages.yml`）

使用 GitHub 官方 Pages Actions：先 `upload-pages-artifact`，再 `deploy-pages`。无需 npm build。权限需开启 `pages: write` 与 `id-token: write`。

## 三、地图 Key 与代理

**硬规则：前端永不出现地图 Key。**

- 本地：沿用 WorkBuddy 代理模式（`_TMapSecurityConfig` 指向本地服务）。
- **上线阻塞项**：当前 `index.html` 中的 `serviceHost` 是 WorkBuddy 沙箱代理占位符（`http://127.0.0.1:__WB_HTTP_PORT__/_TMapService/_wbt/__WB_TMAP_SECRET__`）。公开站发布前必须改为同源相对路径 `/_TMapService/`，由服务端代理注入 Key。该占位地址与 `__WB_TMAP_SECRET__` 字样不得随公开站发布。
- 公开站：改由自建代理转发腾讯地图服务，域名白名单限定为 Pages 域名与自定义域名。
- 代理层负责注入 Key、校验 Referer、限制 QPS；前端脚本只请求同源 `/_TMapService/` 路径。
- 上线前用无痕窗口检查 Network 面板，确认请求中不含明文 Key。

## 四、版权与署名

- 代码：MIT。
- 原创文字、考据注释、数据整理：CC BY-NC-SA 4.0。
- 诗词原文：以公版古籍与 `chinese-poetry` 为底；现代整理本的校勘成果只作参考，不整段复制。
- 古文岛 / 古诗词网：仅作生平与创作背景线索，页面不嵌入其整站内容。
- DataV `area_selector`：仅下载 GeoJSON 作本地现代政区参照，不作为在线底图服务。

## 五、上线后运维

- 每月按 `MONTHLY_PLAN.md` 发布一个批次，并在 `CHANGELOG.md` 记录版本号、新增人物 / 节点 / 比较与考据说明。
- 每季度复查一次地图合规清单与第三方许可状态。
- 保留用户反馈入口；纠错必须回到考据 SOP 六步，不直接改前端文案。
