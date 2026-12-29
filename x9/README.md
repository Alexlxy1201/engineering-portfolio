# X9 AI · 达人采集、智能匹配与自动化客户开发

**[中文交互演示](https://alexlxy1201.github.io/engineering-portfolio/zh/leads.html)** · [中文案例](../cases/leads.zh-CN.md) · [English demo](https://alexlxy1201.github.io/engineering-portfolio/leads.html) · [English case study](../cases/leads.md)

X9 将多次采集的达人资料合并为一份档案，提供合作建议和推荐理由。运营人员复核后可用 AI 辅助起草邀约，系统根据回复和合作进度自动更新待办。

[![X9 creator collaboration workflow](assets/x9-system-hero.png)](https://alexlxy1201.github.io/engineering-portfolio/zh/leads.html)

## Design library

| View | Question |
| --- | --- |
| [Product overview](docs/product-overview.md) | How do discovery and outreach fit into one workflow? |
| [System architecture](docs/system-architecture.md) | Where do the browser helper, service layer and review workspace interact? |
| [Workflow design](docs/workflow-design.md) | How does an observation become a follow-up task? |
| [Experience design](docs/experience-design.md) | What does each role need to review? |
| [Domain design](docs/domain-design.md) | How are profiles, ownership and communication history related? |

The [offline run](../traces/leads.json) uses synthetic observations, a mock language model and simulated communication events. The [scope of this design library](SHOWCASE_SCOPE.md) excludes private source code and operating data.
