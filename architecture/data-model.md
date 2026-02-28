# 数据模型（Data Model）

## 概览

- 关键实体：User、Trip、Membership、ItineraryItem、BudgetPlan、Expense、ExpenseSplit、Attachment、ShareToken
- 关系：
  - 一个 Trip 有多个 Membership（成员关系）
  - 一个 Trip 有多个 ItineraryItem（行程条目）
  - 一个 Trip 有一个 BudgetPlan（预算方案，可版本化）
  - 一个 Trip 有多个 Expense（记账条目）
  - 一个 Expense 有多个 ExpenseSplit（分摊明细）
  - 一个 Trip 可生成多个 ShareToken（分享口令/链接）
- 约束：
  - Trip 私有数据默认仅成员可读写
  - ShareToken scope 内数据对外只读，支持过期
  - 记账分摊在 MVP 先支持“均分”，复杂规则后续扩展

## 实体定义

### User

- 字段：id, nickname, avatarUrl, createdAt
- 索引：id
- 说明：小程序侧用户（可对接平台 openid/unionid，但在领域里抽象成 User）

### Trip

- 字段：id, name, destination, startDate, endDate, description, ownerUserId, inviteCode, createdAt, updatedAt
- 索引：id, inviteCode, ownerUserId
- 说明：一个旅游团的聚合根，承载协作的上下文

### Membership

- 字段：id, tripId, userId, role(owner|member), status(active|left|removed), joinedAt, updatedAt
- 索引：tripId+userId（唯一）, tripId
- 说明：用户与团的关系，用于权限控制与成员管理

### ItineraryItem

- 字段：id, tripId, date, time, title, location, details, assigneeUserId, updatedAt, updatedByUserId
- 索引：tripId+date, tripId
- 说明：行程/攻略条目，支持协作编辑与最近修改信息

### BudgetPlan

- 字段：id, tripId, totalAmount, currency(CNY), categoriesJson, updatedAt, updatedByUserId
- 索引：tripId（唯一或按版本）, tripId+updatedAt
- 说明：预算方案（MVP 可只保留最新一份）

### Expense

- 字段：id, tripId, amount, currency(CNY), category, payerUserId, occurredAt, note, createdAt, createdByUserId
- 索引：tripId+occurredAt, tripId, payerUserId
- 说明：记账条目，分摊明细在 ExpenseSplit

### ExpenseSplit

- 字段：id, expenseId, userId, shareAmount
- 索引：expenseId, expenseId+userId（唯一）
- 说明：分摊明细（MVP 由参与人均分生成 shareAmount）

### Attachment

- 字段：id, tripId, refType(itinerary|expense), refId, url, createdAt, createdByUserId
- 索引：tripId, refType+refId
- 说明：图片凭证/资料附件

### ShareToken

- 字段：id, tripId, scope(itinerary|budget|ledger|all), token, expiresAt, createdAt, createdByUserId, revokedAt
- 索引：token（唯一）, tripId
- 说明：用于对外只读分享；token 可过期或吊销
