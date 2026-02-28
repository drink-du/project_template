export function renderSpecTemplate(featureId) {
  return [
    `# Feature ID: ${featureId}`,
    "",
    "## Objective",
    "- 描述目标：",
    "",
    "## Input",
    "- 参数定义：",
    "",
    "## Output",
    "- 返回结构：",
    "",
    "## Validation Rules",
    "- 校验规则：",
    "",
    "## Error Handling",
    "- 异常说明：",
    "",
    "## Test Cases",
    "- 场景 1：",
    "- 场景 2：",
    "",
    "## Acceptance Criteria",
    "- 验收标准：",
    "",
  ].join("\n");
}

