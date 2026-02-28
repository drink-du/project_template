# Vibe Coding 项目模板使用说明

这个模板用于把「需求 → 设计 → Spec → 代码 → 验证」落到一套**可追溯、可审、可自动化**的工程目录与工作方式里。

## 你会得到什么

- 标准目录结构：Vision / PRD / Architecture / Specs / Prompts / Workflows
- 默认配置：`.vibe-config.yaml`
- Prompt 全集（v1）：用于约束不同角色的产出
- 本地 CLI：用于初始化、校验结构、创建 Spec 等
- 前后端分离代码布局：`apps/` + `packages/`

## 目录结构（约定即规范）

```
project-root/
  vision/                 # 产品愿景
  prd/                    # PRD（需求）
  architecture/           # 设计、数据模型、接口契约（OpenAPI）
  specs/                  # 可实现的强约束 Spec（必须先写）
  prompts/                # Prompt 版本化（v1/v2/...）
  workflows/              # 流程定义（可用于自动化/编排）
  apps/                   # 应用集合（前后端分离）
    backend/              # 后端服务
    frontend/             # 前端应用
  packages/               # 共享包（可复用的类型/SDK/工具）
    shared/
  tests/                  # 测试
  cli/                    # 本地 CLI 工具（vibe）
  .vibe-config.yaml        # 模板配置
```

核心文件参考：

- 配置：[.vibe-config.yaml](file:///Users/dj/workspace/code/project/project_template/.vibe-config.yaml)
- 工作流：[vibe-flow.yaml](file:///Users/dj/workspace/code/project/project_template/workflows/vibe-flow.yaml)
- Prompt v1：[prompts/v1](file:///Users/dj/workspace/code/project/project_template/prompts/v1)
- Spec 示例：[USER_LOGIN.spec.md](file:///Users/dj/workspace/code/project/project_template/specs/USER_LOGIN.spec.md)

## 快速开始

### 1) 安装 CLI 依赖

CLI 位于 `cli/`，使用 Node.js 运行。

```bash
cd cli
npm install
```

### 2) 在项目根目录运行 CLI

在 `project-root/` 下执行：

```bash
node ./cli/vibe.js --help
node ./cli/vibe.js validate
```

`validate` 会检查：

- `.vibe-config.yaml` 是否存在、是否可解析
- 配置中声明的目录是否存在
- 配置中声明的 prompt 文件是否存在
- 默认 workflow 文件是否存在

### 3) 创建你的第一个 Spec

Spec ID 建议使用 `UPPER_SNAKE_CASE`（例如 `USER_LOGIN`）。

```bash
node ./cli/vibe.js spec new USER_LOGIN
```

会生成：

- `specs/USER_LOGIN.spec.md`

然后你需要补齐 Spec 内容，最少包含：

- Objective / Input / Output
- Validation Rules / Error Handling
- Test Cases / Acceptance Criteria

## 推荐工作流（从 0 到 1）

### Step 0：写 Vision（可选但推荐）

在 [product-vision.md](file:///Users/dj/workspace/code/project/project_template/vision/product-vision.md) 中补齐背景、目标与指标。

### Step 1：写 PRD

复制模板 [feature-template.md](file:///Users/dj/workspace/code/project/project_template/prd/feature-template.md) 生成你的功能 PRD，例如：

- `prd/feature-user-login.md`

PRD 的最低要求：

- 清晰的验收标准（Acceptance Criteria）
- 明确的非目标（Out of Scope）

### Step 2：补齐 Architecture（有改动再写）

在 [system-design.md](file:///Users/dj/workspace/code/project/project_template/architecture/system-design.md) 里描述：

- 模块边界与职责
- 数据模型与 API 契约的变化

对应文件：

- 数据模型：[data-model.md](file:///Users/dj/workspace/code/project/project_template/architecture/data-model.md)
- 接口契约（OpenAPI）：[api-contract.yaml](file:///Users/dj/workspace/code/project/project_template/architecture/api-contract.yaml)

### Step 3：写 Spec（强制门禁）

把 PRD 拆成可实现、可测试的 Spec（一个 Spec 对应一段可审的变更）。

规则建议：

- 没有 Spec 不写代码
- 代码/提交信息/PR 描述必须引用 Spec ID

### Step 4：按 Prompt 执行（人做决策，AI 做执行）

Prompts 在 [prompts/v1](file:///Users/dj/workspace/code/project/project_template/prompts/v1)：

- Orchestrator：编排流程、控制门禁
- Product：产出 PRD
- Architect：产出设计与契约
- Spec：产出 Specs
- Developer：按 Spec 产出 patch + tests
- QA：补齐边界测试与验收清单

你可以把对应 prompt 内容复制到你使用的 AI 工具里，填充 Context/Spec/Constraints，然后让它输出补丁或代码改动。

### Step 5：本地验证 + CI 验证

模板提供了 `validate` 做结构校验；具体代码仓库的 lint/test/typecheck 命令由你的项目决定。

## 配置说明（.vibe-config.yaml）

常用配置项：

- `paths.*`：目录位置（如你想调整目录名）
- `prompts.active_version`：当前启用的 prompts 版本（v1/v2/...）
- `prompts.roles.*`：各角色 prompt 文件路径
- `workflow.default`：默认 workflow 文件路径
- `spec_rules.*`：Spec 门禁规则（软/硬约束策略的入口）

## 常用命令

在项目根目录运行：

```bash
node ./cli/vibe.js validate
node ./cli/vibe.js prompt list
node ./cli/vibe.js spec new <FEATURE_ID>
```

## 团队协作建议（最小落地版）

- 每个功能先落 PRD，再拆 Spec；实现时严格按 Spec 交付
- 每个 PR 绑定 Spec 文件（或链接）并在提交信息中引用 Spec ID
- 大改动拆小：单个 patch 保持可审（建议 < 500 行变更）
- QA 不仅跑用例，还要对照 Spec 验收标准逐条打勾
