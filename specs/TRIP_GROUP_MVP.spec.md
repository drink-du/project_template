# Feature ID: TRIP_GROUP_MVP

## Objective
提供旅游团的创建、邀请加入与成员列表能力，作为后续行程/预算/记账的协作载体。

## Input
- 创建团：
  - name: string（1-40）
  - destination: string（1-60）
  - startDate: YYYY-MM-DD
  - endDate: YYYY-MM-DD
  - description?: string（0-500）
- 加入团：
  - inviteCode: string

## Output
- Trip：id, name, destination, startDate, endDate, description?, ownerUserId, inviteCode, createdAt, updatedAt
- Membership：id, tripId, userId, role, status, joinedAt, updatedAt

## Validation Rules
- startDate <= endDate
- name/destination 非空
- inviteCode 必须存在且可用
- 同一用户对同一 tripId 只能存在一条 active 成员关系

## Error Handling
- TRIP_NOT_FOUND：查询 trip 不存在
- INVITE_CODE_INVALID：邀请码无效或已失效
- ALREADY_MEMBER：用户已是成员（active）
- PERMISSION_DENIED：非 owner 执行成员管理/邀请码变更

## Test Cases
- 创建团成功，返回 Trip 并生成 inviteCode，ownerUserId 为当前用户
- startDate > endDate 时创建团失败，返回校验错误
- 使用 inviteCode 加入成功，返回 Membership(role=member,status=active)
- 重复加入同一团返回 ALREADY_MEMBER
- 列出成员返回包含 owner 与 member，且只对成员可见

## Acceptance Criteria
- 团长可创建团并获得可分享的邀请码
- 通过邀请码可加入团，加入后可见成员列表
- 非成员不可读取团信息或成员列表

