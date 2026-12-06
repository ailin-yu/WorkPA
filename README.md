# Kimi Work · Personal Agent 设计说明

[PC 端](https://ailin-yu.github.io/WorkPA/pc/?replay=1) · [移动端](https://ailin-yu.github.io/WorkPA/mobile/?replay=1) · [MacBook 灵动岛](https://ailin-yu.github.io/WorkPA/island/?replay=1)

多个任务并行时，月之小 K 提醒用户处理需要判断的事项。用户给出决定后，任务沿原有上下文继续推进。

[产品架构 PRD](https://chatgpt.com/space/page_c092138d367081919cbcb0a9d0bcbc0e) · [双端 UX Spec](https://chatgpt.com/space/page_41fca30694708191889284a45b8a667e)

## 一、首页主动推荐

月之小 K 汇总跨项目的近期事项，并把可执行的建议放进对话。确认 GenUI 评测后，用户仍可在原对话查询 Data Agent 使用情况，评测完成时会收到结果。

[观看操作视频 · 主动推荐到评测结果](演示/01-proactive.mp4)

## 二、频道协作

频道保留原始文件、讨论和版本。以 Data Agent 月报为例，用户可打开第 4 页核对结论，把反馈发回原频道，再对照新版复阅。

[观看操作视频 · 移动端审阅月报](演示/02-channel.mp4)

## 三、MacBook 灵动岛

顶部折叠态提示待处理数量，展开后只呈现「待输入」和「待审阅」。点击事项进入对应的决策或文件，处理后返回可看到更新的待办。

[观看操作视频 · 从灵动岛处理任务](演示/03-island.mp4)

三个入口使用预置演示数据，每次刷新从初始状态开始。灵动岛为浏览器中的桌面交互原型。PRD 与 UX Spec 仍按原空间权限访问。
