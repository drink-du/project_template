# Feature ID: ITINERARY_COLLAB_MVP

## Objective
团内成员可协作维护行程/攻略条目，支持按日期查看与基础变更追踪。

## Input
- tripId: string
- 行程条目：
  - date: YYYY-MM-DD（必填）
  - time?: string（HH:mm，可选）
  - title: string（1-80，必填）
  - location?: string（0-120）
  - details?: string（0-2000）
  - assigneeUserId?: string（成员 userId，可选）

## Output
- ItineraryItem：id, tripId, date, time?, title, location?, details?, assigneeUserId?, updatedAt, updatedByUserId

## Validation Rules
- 只有团成员可读写
- date 必须在 trip.startDate ~ trip.endDate 范围内（超出则拒绝或提示）
- title 非空
- assigneeUserId 如存在必须是该团 active 成员

## Error Handling
- TRIP_NOT_FOUND：trip 不存在
- PERMISSION_DENIED：非成员访问
- ITINERARY_ITEM_NOT_FOUND：条目不存在
- VALIDATION_ERROR：字段不合法或超范围

## Test Cases
- 成员创建行程条目成功，updatedByUserId 为当前用户
- 非成员创建/读取行程条目失败（PERMISSION_DENIED）
- date 超出团日期范围创建失败（VALIDATION_ERROR）
- assigneeUserId 非成员时创建失败（VALIDATION_ERROR）
- 列表查询按 date 返回全部条目，包含 updatedAt/updatedByUserId

## Acceptance Criteria
- 团内成员可新增/编辑/删除行程条目
- 团详情可查看行程列表并感知最近修改人/时间

