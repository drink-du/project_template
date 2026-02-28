# 系统设计（System Design）

## 总览

Vibe Coding 的核心是把「需求到交付」变成可追溯的工程流水线：

- Spec 约束：没有 Spec 不写代码
- Patch 交付：以最小可审的变更提交
- 自动验证：Lint / 测试 / 安全扫描
- 人做决策：关键选择与合并由人确认

## 分层模型

```text
Human (Decision Layer)
        ↓
AI Orchestrator
        ↓
Role Agents
        ↓
Spec System
        ↓
Code Generator
        ↓
Git + CI
```

## 关键产物

- PRD：面向业务与验收的需求文档
- Architecture：技术选型、模块划分、数据模型、接口契约
- Specs：面向实现与测试的强约束说明
- Prompts：可版本化的 Agent 行为规范
- Workflows：可自动化执行的流程定义

## 代码布局

- 前端与后端分离，放在 apps/ 下
- 跨端/跨服务共享放在 packages/ 下

推荐结构：

```text
apps/
  backend/   # 后端服务
  frontend/  # 前端应用
packages/
  shared/ # 共享代码（类型/SDK/工具）
```

## 结伴旅游小程序（MVP）架构要点

### 业务能力划分

- Trip（组团与成员）：创建团、邀请/加入、角色与权限
- Itinerary（行程协作）：条目 CRUD、变更记录
- Budget（预算）：预算方案、预算使用进度（由记账聚合）
- Ledger（记账与分摊）：记账条目、参与人均分、个人应收/应付汇总
- Share（分享只读）：生成 token、按 scope 输出只读视图

### 权限模型（简化）

- 团长 owner：管理成员、可移除成员、可生成分享 token
- 成员 member：可编辑行程/预算/记账（MVP 统一为可写）
- 外部访客：仅通过有效 share token 只读访问 scope 数据

### 一致性与协作策略（MVP）

- 采用“最后写入胜出 + 记录 updatedAt/updatedBy”满足基础协作
- 对关键动作做幂等：加入团、生成邀请链接、生成分享 token
- 记账分摊：条目创建时生成 split 明细，汇总按 split 聚合

### 数据与接口契约

- 领域实体与关系见 data-model.md
- 对外 API 契约见 api-contract.yaml

## CLI 工具架构

CLI 的定位：在本地把规范「落地成可执行动作」，并把产物组织到标准目录里。

### 命令分层

- init：初始化项目骨架、生成默认配置
- spec：创建 Spec 模板、列出/校验 Spec
- prompt：列出/升级 Prompt 版本
- workflow：校验工作流定义文件结构
- validate：一键做本地预检（结构/约束/基本规则）

### 模块边界

- core：领域逻辑（目录规范、Spec 解析、规则校验）
- io：文件系统读写与路径解析
- commands：命令入口与参数解析
- config：读取/合并/校验 .vibe-config.yaml

### 可扩展点

- rules：自定义规则集（例如：强制 spec id、限制改动范围）
- generators：生成器（Spec 模板、Prompt 模板、工作流模板）
- plugins：未来可接入企业平台（审计、Owner 审批、CI 触发）
