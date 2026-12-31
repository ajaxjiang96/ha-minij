# 0.4.0b5 控制测试版

本版运行代码已在所有者 HA 本地完成本轮验收，现通过 GitHub Release 和 HACS 测试版渠道提供。
0.4.0b5 的历史行为见下文。目前源码仅为 V6-XNB 提供控制，最新支持范围见[支持政策](support.md)。
服务端自己的认证、设备保护和命令拒绝仍由服务端处理；失败会在 HA 报错。

## 本次可以测试的控制

| 控制 | 请求与取值依据 | 当前验证范围 |
| --- | --- | --- |
| 童锁 | 原生 childLock 布尔路径 | 本次诊断含 working 状态开/关后的云端上报变化；面板效果未单独确认 |
| 提示音 | App 更多设置的 promptTone | waiting 已有实际静音/解除与恢复记录；其他状态待测 |
| 唤醒（实验） | 原生菜单“开机”的 power_on | 断网生成的准确请求已观察；所有者确认本地 b4 唤醒有效 |
| 启动待选程序（实验） | 原生程序详情“立即运行”的 activate | 按所选程序 ID 单次发送；所有者确认本地 b4 普通启动有效 |
| 暂停（实验） | 运行中面板 pause + 实际运行程序 ID | 所有者确认按下后立即暂停并有语音播报 |
| 继续（实验） | 暂停面板 activate + 实际运行程序 ID | 本轮诊断显示执行后上报工作中，剩余100→99分钟 |
| 停止／关机（实验） | 停止确认与设备菜单均发送 power_off | 两个 App 入口载荷相同；所有者确认状态稍有延迟后正常回待机 |
| 待启动程序 | 本机程序列表 + 目标程序参数读取 | 本地选择草稿，不发送设备命令；不同程序参数已只读核对 |
| 洗涤水位、温度、漂洗次数、烘干、烘干强度、蒸汽除菌、UVC 筒灯 | 所选程序的 optionalValueList；待启动草稿 + activate，运行中 workingUserStatsSetup | 22 程序只读发现参数并集 7 项；此前单参数控制有所有者反馈，当前批量启动待验收 |
| 清洁提醒、托管（设备提供时）、提醒次数 | 智能清洁网页及本机元数据 | 本机提供提醒及 5–50 次的选项，托管字段为 null，App 隐藏 |
| 立即筒清洁 | 网页 immediateExecBucketClean 原样参数 | 仅单次请求并记录云端接受；不将 ACK 说成机器已运行 |

“待启动程序”仅保存在本次加载期间，重启后重新使用云端目录初值。它不代表机器已切换或启动，实际程序仍看“设备上报程序”传感器。
切换时先读取目标参数，成功后整组替换；读取失败保留旧选择和参数。后台刷新保留草稿，Diagnostics 单独标明 `selection_source` 和 `cloud_catalog_current`。

参数项随所选程序变化；不支持的参数显示不可用、选项清空。温度等是协议枚举：
例如“40℃”对应值 3，不能把数字 40 直接当协议值。输入必须在设备最新提供的选项里。
这是参数正确性检查，不是人为限制运行状态。切换程序后不会继续使用先前程序的参数 ID。

普通唤醒和启动已经取得原生 App 的准确动作值，分别使用 `power_on` 和 `activate`。
先选“待启动程序”，核对下方参数，再显式按“启动待选程序（实验）”。启动不会自动调用唤醒，
不会重发，也不把云端接受改成“运行中”。要只唤醒则单独按“唤醒（实验）”。
程序草稿初值可能是云端目录保留的上次程序，启动前应明确选一次所需程序。

此前版本按观察到的空列表启动路径发送 `activate`。0.5.0 在离线恢复和原生链路核对后，
改为将所选程序最新枚举参数构建为非空 `userDeviceModeStatsSimpleList`，包括值 `0`。
待启动设置只保存在本地，运行中设置则绑定实际运行程序并使用单参数写入。
完整行为和验证边界见[参数草稿指南](pending-parameters.md)与[协议研究](program-parameter-research.md)。
批量启动的实际组合效果、是否改变云端保存默认值尚未实机验证，不沿用普通启动的验收结论。
暂停与继续分别临时读取 `getRunningCurrentDeviceMode` 的 `id`，再发送 `pause` / `activate`，
包含原生空参数列表；没有运行程序时不发送。它们不使用本地“待启动程序”。
App 的运行面板停止方块经“即将停止”确认后，与菜单“关机”都发送 `power_off`，
本版合并为“停止／关机（实验）”，按下会尝试终止当前程序并关机，不是暂停。
关机不依赖程序目录或参数读取成功。服务端保护仍由服务端决定，客户端不额外按状态拦截。
上述三个新按钮已补齐本轮控制验收记录，现场观察与云端读回分别见[验证记录](validation.md)。
其他程序、参数组合和固件的覆盖继续按实际证据记录。

旧版 `deviceModeSetup` 虽被云端接受，目录当前项却未随之变化；
它不能证明交互式程序切换，已删除该写入路径，改为明确的待启动草稿。

## 安装与回退

通过 HACS 选择 `v0.4.0b5`，或使用同名 Release 的手动安装包。更新前在 HA 本地备份现有 `custom_components/minij` 和实体注册表副本。
替换仅针对 MiniJ 目录，保留账号配置、实体身份和已有自动化；重启 HA 后核对加载版本。
原先已被 HA 注册为禁用的控制通过 HA 界面启用，不通过运行时迁移重写用户偏好。

回退时恢复备份中的 MiniJ 目录并重启。通过 HACS 下载与本地版本一致的 `v0.4.0b5` 可统一版本记录。
选择旧版本会回退到相应功能范围。HACS 的下载版本记录与本地 manifest 版本可能不同，验收以运行的 manifest 为准。

## 测试与 Diagnostics

所有设备指令由所有者按自己的顺序操作；安装、加载、发现程序和下载诊断不会自动操作机器。
每个控制请求最多发送一次，允许少量读回确认；不自动重发未知结果。
“请求被云端接受”与“机器已执行”分开记录，实体状态来自实际读取。

每批操作后直接下载 MiniJ 的 Diagnostics，再反馈机器/App 的实际表现。
**先下载再重启**：最近 30 条控制台账只保留于本次集成加载期间，重启/重载会清空。
台账包含时间、功能、目标值、请求前缓存状态、响应分类和耗时，不包含令牌、手机号、
设备/账号/程序/参数 ID、原始响应或错误正文。设备设置和程序选项是缓存摘要，下载不额外轮询。
这些记录帮助比对“界面操作→云端接受/拒绝→稍后上报→机器观察”，不能单凭 ACK 判定功能成功。

## 协议证据

- 程序读取：GET device/v2/getDeviceModeList（deviceId、空 bucketCode）。
- 参数读取：GET device/v2/getUserDeviceMode（deviceId、所选程序 ID）；不能固定读目录旧 currentDeviceMode.id。
- 选择草稿：只读目标程序参数并更新本地完整快照，无程序写入请求。
- 唤醒：POST device/v2/deviceOperate，`{deviceId, bucketCode: "", operateType: "power_on"}`。
- 启动：同一路径，`operateType: "activate"`，另带 `activateParam: {userDeviceModeId, userDeviceModeStatsSimpleList: [{userDeviceModeStatsId, code, value}]}`。
- 实际运行程序：GET device/v2/getRunningCurrentDeviceMode（deviceId、空 bucketCode）；空闲可返回 null。
- 暂停：POST device/v2/deviceOperate，`operateType: "pause"`，`activateParam` 的 `userDeviceModeId` 使用运行程序，参数列表为空。
- 继续：`activate` 载荷使用空参数列表，程序 ID 来自运行程序，不能来自草稿。
- 停止／关机：POST device/v2/deviceOperate，`{deviceId, bucketCode: "", operateType: "power_off"}`，不带 activateParam。
- 运行中单参数写入：POST device/v2/workingUserStatsSetup，deviceId/basicFunction/value/userDeviceModeStatsId 均为字符串。
- 详情页 deviceStatsSetup 列表字段已由离线原生链路确认；待机回读未观察到保存值改变，因此当前源码不使用它保存草稿。
- 智能清洁：GET device/getIntelligentBucketClean；POST device/switchBasicFunction、device/remindAfterCleanTimes、device/immediateExecBucketClean。
- 立即清洁的 deviceModeId 原样来自元数据，包含本机的 null；网页本身仍显示按钮，是否执行需真实验收。

原始抓包和私有元数据仅保留本机忽略目录。REA 静态分析与只读 API、合成 HA 回归、
实际部署和设备写入验收分别记录，不将其中一种证据替代另一种。
