# Feature ID: BUDGET_AND_LEDGER_MVP

## Objective
团内支持制定预算与记账，并基于“参与人均分”计算 AA 汇总（每人应收/应付）。

## Input
- tripId: string
- 预算更新：
  - totalAmount: number（>0）
  - categories: [{ name: transport|lodging|food|tickets|other, amount: number (>=0) }]
- 新增记账：
  - amount: number（>0）
  - category: transport|lodging|food|tickets|other
  - payerUserId: string（必须为团内 active 成员）
  - splitUserIds: string[]（至少 1 人，且都为团内 active 成员）
  - occurredAt: RFC3339 date-time
  - note?: string（0-500）
  - attachmentUrls?: string[]

## Output
- BudgetPlan：id, tripId, totalAmount, currency(CNY), categories[], updatedAt, updatedByUserId
- Expense：id, tripId, amount, currency(CNY), category, payerUserId, occurredAt, note?, splits[], createdAt, createdByUserId
- LedgerSummary：
  - items: [{ userId, paid, shouldPay, net }]
  - net = paid - shouldPay

## Validation Rules
- 只有团成员可读写
- totalAmount > 0
- categories.amount 之和可小于等于 totalAmount（允许留余量）
- splitUserIds 不可为空，且必须全部是 active 成员
- 均分规则：shareAmount = amount / splitUserIds.length，保留 2 位小数，剩余分配策略需确定（MVP：向下取 2 位后，余数从列表顺序依次 +0.01）

## Error Handling
- TRIP_NOT_FOUND：trip 不存在
- PERMISSION_DENIED：非成员访问
- VALIDATION_ERROR：字段不合法

## Test Cases
- 成员更新预算成功，返回 BudgetPlan，updatedByUserId 为当前用户
- totalAmount <= 0 更新失败（VALIDATION_ERROR）
- 新增记账成功，splits 数量等于 splitUserIds.length，shareAmount 合计等于 amount
- splitUserIds 包含非成员，创建失败（VALIDATION_ERROR）
- 汇总接口返回每人 paid/shouldPay/net，且满足 sum(net)=0（允许 0.01 级别的舍入误差校验）

## Acceptance Criteria
- 团内可设置预算并查看预算数据
- 团内可记账并自动生成均分明细
- 可查看 AA 汇总（每人应收/应付）

