# Feature ID: SHARE_READONLY_MVP

## Objective

支持把团的行程/预算/账本以只读方式对外分享，通过 token 控制范围与过期。

## Input

- 创建分享：
  - tripId: string
  - scope: itinerary|budget|ledger|all
  - expiresAt?: RFC3339 date-time
- 访问分享：
  - token: string（路径参数）

## Output

- ShareToken：id, tripId, scope, token, expiresAt?, createdAt, createdByUserId, revokedAt?
- SharedView：
  - scope
  - trip（基础信息）
  - itinerary? / budget? / ledger?（按 scope 输出）

## Validation Rules

- 只有团内成员可创建 share token
- token 必须唯一且不可预测（安全随机）
- expiresAt 可选；若存在，过期后访问返回 SHARE_EXPIRED
- 外部访问一律只读，不暴露成员隐私字段（例如头像/昵称可脱敏或不输出）

## Error Handling

- TRIP_NOT_FOUND：trip 不存在
- PERMISSION_DENIED：非成员创建分享
- SHARE_NOT_FOUND：token 不存在或已吊销
- SHARE_EXPIRED：token 已过期

## Test Cases

- 成员创建 share token 成功，返回 token 与 scope
- 非成员创建 share token 失败（PERMISSION_DENIED）
- 使用有效 token 访问返回 SharedView，且仅包含 scope 对应字段
- token 过期后访问返回 SHARE_EXPIRED
- token 被吊销后访问返回 SHARE_NOT_FOUND

## Acceptance Criteria

- 可生成行程/预算/账本的只读分享链接（按 scope）
- 未登录用户可通过有效 token 查看分享内容
- 团内私有数据不会被未授权访问
