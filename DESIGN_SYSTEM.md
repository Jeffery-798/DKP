# DKP 系统 UI 结构与 Design Tokens

## 结构说明

- 登录层：进入系统前先登录，登录后锁定账号身份。
- 主框架：左侧固定导航，右侧工作区。
- 总览：指标卡、DKP 记录、待处理任务、后勤兑换消息。
- 成员：部门 DKP 上传、负责人列表、DKP 操作记录。
- 任务：任务状态筛选、任务卡片、审批流程状态。
- 审批：舰队长专属审批台。
- 兑换：分类筛选、物品兑换卡、兑换记录。
- 规则：舰队长可新增、编辑、删除全部规则和 DKP 点数；其他账号只读。

## Token 表

| 类型 | Token | 值 |
| --- | --- | --- |
| Color | `--color-bg` | `#f7f8f6` |
| Color | `--color-bg-elevated` | `#ffffff` |
| Color | `--color-sidebar` | `#17201d` |
| Color | `--color-text` | `#1d211f` |
| Color | `--color-text-muted` | `#66706a` |
| Color | `--color-primary` | `#1d6b61` |
| Color | `--color-accent` | `#c4923c` |
| Spacing | `--space-1/2/3/4/6/8/10/12` | `4/8/12/16/24/32/40/48px` |
| Radius | `--radius-sm/md/lg` | `4/8/12px` |
| Shadow | `--shadow-sm/md/lg` | light elevation shadows |
| Type | `--text-32/24/20/16/14/12` | fixed type scale |
| Leading | `--leading-32/24/20/16/14/12` | `40/32/28/24/20/16px` |

## 可运行代码

当前实现使用 Vanilla HTML/CSS/JS，不需要构建工具。直接打开 `index.html`，或在项目目录运行静态服务器即可。
