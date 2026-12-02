# 通过 Marketplace 或 HACS 安装和更新

需要 Home Assistant 2026.10.4+ 以及绑定设备的小吉账号。

## Home Assistant 2026.11 及更新版本

1. 在 **设置 → Marketplace** 搜索 **MiniJ**。如果搜索不到，可[在自己的 Marketplace 打开 MiniJ 仓库](https://my.home-assistant.io/redirect/marketplace_repository/?owner=ajaxjiang96&repository=ha-minij&category=integration)，按提示添加自定义仓库。
2. 安装 MiniJ。默认的 `v0.1.1` 支持监测。如需控制功能，从仓库菜单选择 `v0.5.0b2` 测试版，并启用 **预发布 / Pre-release** 开关以接收后续测试版。添加自定义仓库时，如界面提示连接 GitHub，请按提示完成。
3. 进入 **设置 → 设备与服务 → 添加集成 → MiniJ**，选择登录方式。更新已有集成后，按 Home Assistant 的提示重启。

[Home Assistant Marketplace 发布与更新说明](https://contributors.home-assistant.io/marketplace/guides/releases/)

## Home Assistant 2026.10.4 的 HACS 安装

1. 打开 HA 侧栏的 **HACS**。
2. 右上角 **⋮ → 自定义仓库**，仓库填写
   `https://github.com/ajaxjiang96/ha-minij`，类型选择 **集成 / Integration**，添加。
3. 搜索 **MiniJ**，打开仓库详情并选择下载。
4. 通常选择 GitHub Releases 已实际发布的最新稳定版本。仅体验测试版时，
   在下载/重新下载界面启用**显示测试版 / beta**，
   选择 `v0.5.0b2` 等已发布版本。不同 HACS 版本的文字可能略有不同。
   如果尚未发布版本，HACS 可读取默认分支；不要把计划版本误认为已发布。
5. 重启 HA，进入 **设置 → 设备与服务 → 添加集成 → MiniJ**，按提示登录。

[在 HA 中打开本仓库](https://my.home-assistant.io/redirect/hacs_repository/?owner=ajaxjiang96&repository=ha-minij&category=integration)
需要你自己的 HA 地址和已安装的 HACS；本链接不会替你登录小吉。

## 已有手动安装

首个测试版使用 `0.1.1b1`，高于先前未发布的开发包 `0.1.0`，
避免包管理器将新测试版视为降级；配置结构不变，无需迁移或重新建条目。

更新前备份 HA。让 HACS 下载到相同的 `custom_components/minij` 位置，
保留现有集成条目，不重新创建账号、设备或实体，重启后确认原实体 ID、名称、区域和自动化仍在。
控制测试版增加新实体，本轮 V6-XNB 共25实体；数量随设备能力可能不同。
不要在 HACS 和手动文件之间反复覆盖不同版本。

若菜单空白或仍显示旧说明，重启 HA 后按 **Cmd+Shift+R**（Windows/Linux 为
**Ctrl+Shift+R**）刷新，并检查翻译文件完整。

## 更新、回退与卸载

- 在 HACS 仓库菜单更新信息后，下载/重新下载需要的版本并重启 HA。
  仅更新仓库信息不会替换本地组件。
- 回退使用 HACS 的版本选择器，或用更新前备份恢复；保留条目及实体标识。
  尚无公开稳定版时，不假设存在可回退的稳定版本。
- 完全卸载时，先在“设置 → 设备与服务”删除 MiniJ 条目，再从 HACS 移除组件并重启。

## 独立安装验收

记录 HACS/HA 版本、安装的版本标签、公开型号与固件，确认：

- 下载和重启后能打开中文登录流程，不依赖 APK 或模拟器；
- 自己的账号可登录并看到绑定设备的监测与控制实体；
- 既有用户更新后，原实体 ID、名称、区域和自动化不变；
- 正常重启后无需重新发送验证码即可恢复，若失败只记录提示；
- 可下载诊断，分享前检查 HA 外围系统元数据并删除隐私。

安装、登录及下载诊断不会自动发送设备命令。控制效果由所有者在正常使用中显式操作核对，
无需为了安装验收额外洗涤，也不触发固件更新。
尚未完成独立真实 HACS 安装时，CI 和 ZIP 测试只能证明各自覆盖的部分。

依据：[HACS 仓库布局与发布](https://www.hacs.xyz/docs/publish/integration/)、
[版本规则](https://www.hacs.xyz/docs/publish/start/)、
[下载和更新操作](https://www.hacs.xyz/docs/use/repositories/dashboard/)。

## 已安装测试版，却提示更新为提交号

如果安装版本是 `v0.1.1b1` 等标签，而最新版本显示为短提交号，
先确认 HACS 的预发布开关已打开：单次下载时选中测试版，不一定等于更新实体持续追踪测试版。

打开 **设置 → 设备与服务 → 实体**，搜索 MiniJ，并在筛选中包含已禁用实体。
找到 HACS 提供的 **Pre-release／预发布**开关，先从实体设置启用该实体，再打开开关。
随后更新 HACS 仓库信息。这个开关不在 MiniJ 自身的配置或更新弹窗中。

例如 `489c35d` 与 `v0.1.1b1` 是同一发布提交，不需要仅因显示形式不同重复安装。
[HACS 官方开关说明](https://www.hacs.xyz/docs/use/entities/switch/)说明该实体默认禁用，
其开关状态决定更新实体是否考虑预发布版本。

## 0.5 自定义卡片与通知蓝图

Marketplace 或 HACS 的 Integration 更新只安装后端。卡片请按[前端资源指南](dashboard.md)单独安装发布页的 `minij-card.js`，
通知请按[蓝图指南](automations.md)自行导入；不会随集成更新自动创建卡片或自动化。
