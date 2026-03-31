# Data Model: 博客聚合网站

## Entity Summary

| Entity | Description |
|--------|-------------|
| Blog | A submitted blog post with review workflow |
| Admin | Administrator credentials for login |
| ReviewOperation | A single review action on a blog |

---

## Blog

| Field | Type | Required | Validation | Notes |
|-------|------|----------|------------|-------|
| id | string (UUID) | Yes | Auto-generated | Unique identifier |
| title | string | Yes | Max 100 chars, non-empty | Blog name/title |
| createdAt | string (ISO 8601) | Yes | User-supplied | Blog creation date/time |
| authorName | string | Yes | Max 50 chars, non-empty | Blogger's name |
| authorUrl | string | Yes | Valid URL format, max 500 chars | Blog URL |
| submittedAt | string (ISO 8601) | Yes | Auto-generated | Submission timestamp |
| status | BlogStatus | Yes | One of: pending/published/rejected | Review status |
| reviewedAt | string (ISO 8601) | No | Set on review | When blog was reviewed |
| reviewedBy | string | No | Set on review | Reviewer identifier |

### BlogStatus Enum

```
pending    — Submitted, awaiting review
published  — Approved and visible to visitors
rejected   — Rejected, not visible to visitors
```

### State Transitions

```
[New Submission] → pending
pending → published  (admin approves)
pending → rejected   (admin rejects)
published → (no transitions out)
rejected  → (no transitions out)
```

---

## Admin

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| username | string | Yes | Login username |
| password | string | Yes | Login password (stored as-is in local JSON for demo) |

### Default Credentials (set at initialization)

- username: `admin`
- password: `admin123`

---

## ReviewOperation

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| blogId | string | Yes | ID of reviewed blog |
| action | ReviewAction | Yes | approve or reject |
| reviewedAt | string (ISO 8601) | Yes | Auto-generated |
| reviewer | string | Yes | Reviewer username |

### ReviewAction Enum

```
approve  — Blog status changes to published
reject   — Blog status changes to rejected
```

---

## Local Storage Schema

### Key: `blogs`

Value: JSON array of Blog objects.

### Key: `adminSession`

Value: `{ "loggedIn": boolean, "username": string }`

---

## Validation Rules

| Rule | Field | Error Message |
|------|-------|---------------|
| Non-empty | title | 博客名称不能为空 |
| Max 100 chars | title | 博客名称不能超过 100 字符 |
| Non-empty | createdAt | 博客创建时间不能为空 |
| Non-empty | authorName | 博主名称不能为空 |
| Max 50 chars | authorName | 博主名称不能超过 50 字符 |
| Valid URL format | authorUrl | 请输入有效的博客地址 |
| Max 500 chars | authorUrl | 博客地址不能超过 500 字符 |
| Valid credentials | admin login | 用户名或密码错误 |
