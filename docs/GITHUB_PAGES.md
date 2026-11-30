# GitHub Pages 公开站发布与合规清单

> 目标：40 人数据齐备后，把本地静态站发布为公开可访问站点。当前为发布准备，不提前上线。

## 一、发布前检查（必须全部通过）

- [ ] 人物数达到 40，且校验脚本输出 `ERRORS 0`
- [ ] 所有节点的出处、置信度、异说字段完整
- [ ] 地图合规：仅使用腾讯 / 高德 / 百度 / 天地图；前端无 Key；GCJ-02；无 OSM / Google / Mapbox
- [ ] 页面常驻「历史政区与疆域为示意性复原」说明
- [ ] 政权并立与异族政权节点标明归属（如 1140 年济南属金、937—975 年金陵属南唐）
- [ ] 第三方数据许可页齐备：chinese-poetry（MIT）、CHGIS / Hartwell（学术非商用）、DataV GeoJSON（仅本地参照）
- [ ] README 与 LICENSE 已随仓库公开
- [ ] 未包含任何未经授权的整站复制内容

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
