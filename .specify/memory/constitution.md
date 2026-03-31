<!--
Sync Impact Report
================================================================================
Version change: 0.0.0 → 1.0.0 (initial creation)
Modified principles: N/A (all new)
Added sections: Technology Constraints, Development Workflow, Governance
Removed sections: None
Templates requiring updates: N/A
  - plan-template.md: ✅ No changes needed — Constitution Check gates align with Frontend-Only principle
  - spec-template.md: ✅ No changes needed — mandatory sections remain unchanged
  - tasks-template.md: ✅ No changes needed — task categorization unchanged
  - Command files: ✅ No changes needed — no agent-specific references that conflict
Follow-up TODOs:
  - TODO(RATIFICATION_DATE): Set when project is formally adopted; currently 2026-03-31
================================================================================
-->

# my-spec-kit 项目宪章

## 核心原则

### 一、前端优先架构

应用所需的所有数据必须从本地嵌入的来源获取。禁止向后端服务发起网络请求。如果某个功能需要从外部服务获取数据，则必须通过项目打包的本地 JSON 模拟文件提供。

**理由**：本项目为演示项目，不存在后端基础设施。本地嵌入数据确保项目无需任何服务器依赖，易于分享和运行。

### 二、组件化 UI

UI 元素必须构建为自包含、可复用的组件。每个组件必须有单一、明确的职责。组件必须可独立测试——组件的行为必须在不渲染整个应用的情况下即可验证。

**理由**：组件隔离确保代码库在复杂度增长时仍可维护，并允许各功能独立演示。

### 三、模拟数据优先

所有数据场景（包括增删改查、分页、筛选和错误状态）必须优先使用本地 JSON 模拟数据实现。除非经过明确的宪章修订批准，否则不得引入基于网络的数据获取。

**理由**：模拟数据优先确保项目始终无需后端基础设施即可运行，UI 逻辑可完全独立演示。

### 四、测试先行 UI 开发

对于 UI 功能，在可行的情况下必须先编写测试，再进行实现。组件和页面级交互必须遵循测试驱动周期（编写失败测试 → 实现功能 → 验证测试通过）。

**理由**：测试先行确保每个 UI 功能可演示和验证，降低组件化前端中出现交互问题的风险。

### 五、简洁原则（YAGNI）

项目必须以满足当前需求的最简单实现为起点。不得为假想的未来需求引入复杂性。在添加任何非平凡的抽象之前，必须提供书面说明，解释当前更简单的方案为何不足。

**理由**：作为演示项目，清晰性和可运行性优先。YAGNI 使项目对新贡献者和审查者保持友好。

## 技术约束

本项目是**纯前端应用**，以下约束适用：

- **无后端服务**：无服务端逻辑、无 API 端点、无服务端渲染。
- **无网络数据获取**：所有数据均来自项目打包的本地 JSON 文件。
- **状态管理**：仅允许本地组件状态或浏览器存储（localStorage、sessionStorage）。
- **部署方式**：仅支持静态托管（如 GitHub Pages、Netlify 静态部署）。

任何引入后端服务或网络数据获取的提案，必须作为宪章修订处理，需经过明确批准。

## 开发流程

1. **功能规格**（`/speckit.specify`）：每个功能在开始实现前，必须先文档化用户场景、功能需求和成功标准。
2. **实施计划**（`/speckit.plan`）：创建技术计划，涵盖项目结构、数据模型和任务分解。
3. **任务执行**（`/speckit.implement`）：按任务列表分阶段执行任务。标记为 [P] 的并行任务可并发运行。
4. **质量检查**（`/speckit.checklist`）：功能检查清单在功能完成前验证完整性。

## 治理

- **最高效力**：本宪章优先于所有其他项目规范。当任何项目文档与本宪章冲突时，以本宪章为准。
- **修订程序**：任何原则或约束的添加、删除或重新定义，必须附带迁移计划并经过明确批准后方可合并。
- **合规检查**：所有 Pull Request 和代码审查必须验证是否符合前端优先架构和模拟数据优先原则。违反简洁原则和 YAGNI 的复杂性必须在 PR 描述中说明理由。
- **复杂性论证**：任何偏离最简单方案的变更，必须书面说明更简单的替代方案为何不足以满足当前需求。

**版本**：1.0.0 | **批准日期**：2026-03-31 | **最后修订**：2026-03-31
