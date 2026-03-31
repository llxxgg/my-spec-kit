---

description: "Task list for 博客聚合网站 feature implementation"
---

# Tasks: 博客聚合网站

**Input**: Design documents from `/specs/001-blog-aggregation/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/data-access.md

**Tests**: Tests are not explicitly required in the feature specification; no test tasks will be generated.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Project root: `/Users/m11003005586/go/src/my-spec-kit`
- Source: `src/`
- Build output: `dist/`
- All paths below are relative to `src/`

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize Vite + React + TypeScript project with Tailwind CSS and React Router

- [x] T001 Initialize Vite React TypeScript project in project root (run `npm create vite@latest . -- --template react-ts` in project root), install dependencies: `react-router-dom`, `tailwindcss`, `postcss`, `autoprefixer`, `uuid`
- [x] T002 Configure Tailwind CSS: create `tailwind.config.js` and update `index.css` with `@tailwind` directives
- [x] T003 Configure `tsconfig.json` and `vite.config.ts` for strict TypeScript mode
- [x] T004 Create `src/index.css` with Tailwind directives and base styles

---

## Phase 2: Foundational (Shared Infrastructure)

**Purpose**: Types, services, utilities — required before any page can be implemented

- [x] T005 [P] Create TypeScript types in `src/types/index.ts`: `BlogStatus` enum (`'pending' | 'published' | 'rejected'`), `Blog` interface, `BlogInput` interface, `Admin` interface, `ReviewAction` type
- [x] T006 [P] Create `src/utils/sanitization.ts`: `escapeHtml()` utility to prevent XSS for blog title, authorName, authorUrl display
- [x] T007 [P] Create `src/utils/validation.ts`: `validateBlogInput()` function returning `{ valid: boolean, errors: Record<string, string> }` — validates: title (non-empty, max 100), createdAt (non-empty), authorName (non-empty, max 50), authorUrl (valid URL, max 500); and `validateCredentials()` for admin login
- [x] T008 Create `src/data/initialData.ts`: export `INITIAL_BLOGS` array with 3 sample Blog objects matching data-model.md (one published, one pending, one rejected)
- [x] T009 Create `src/services/blogService.ts`: implement `BlogService` class with `getAllBlogs()`, `getPublishedBlogs()`, `getPendingBlogs()`, `getBlogById()`, `getBlogsByTitle()`, `submitBlog()`, `approveBlog()`, `rejectBlog()` — all data stored in/loaded from `localStorage` key `blogs`, initialize with `INITIAL_BLOGS` if empty
- [x] T010 Create `src/services/adminService.ts`: implement `AdminService` with hardcoded credentials (`admin`/`admin123`), `login()` returning boolean, `getSession()`/`setSession()` using `localStorage` key `adminSession`
- [x] T011 Create `src/hooks/useAuth.ts`: custom hook returning `{ isLoggedIn: boolean, login, logout }` backed by adminService

---

## Phase 3: User Story 4 — 管理员登录 (Priority: P1) 🎯 MVP First

**Goal**: Admin can log in with username and password, accessing the review dashboard

**Independent Test**: Navigate to `/admin/login`, enter `admin`/`admin123`, verify redirect to `/admin/review`

### Implementation

- [x] T012 [P] [US4] Create `src/components/Header.tsx`: navigation header with links to `/` (博客展示), `/submit` (博客提交), `/status` (审核状态), and `/admin/login` (管理员登录) or `/admin/review` (审核管理) depending on auth state
- [x] T013 [P] [US4] Create `src/components/Footer.tsx`: simple footer with site name
- [x] T014 [US4] Create `src/pages/AdminLoginPage.tsx`: login form with username and password inputs, submit button, error message display, calls adminService.login() on submit, redirects to `/admin/review` on success

---

## Phase 4: User Story 4 — 管理员审核博客 (Priority: P2)

**Goal**: Admin can view pending blogs and approve/reject them

**Independent Test**: With pending blogs in localStorage, navigate to `/admin/review`, verify pending list shows, click Approve, verify blog disappears from pending list

### Implementation

- [x] T015 [US4] Create `src/pages/AdminReviewPage.tsx`: protected route (redirect to `/admin/login` if not logged in), displays all pending blogs as cards showing title, authorName, authorUrl, createdAt, submittedAt, with "通过" (Approve) and "拒绝" (Reject) buttons, calls blogService.approveBlog() or blogService.rejectBlog() on click, refreshes list after action, shows empty state when no pending blogs
- [x] T016 [US4] Wrap `AdminReviewPage` with `useAuth()` guard: redirect to login if not authenticated

---

## Phase 5: User Story 1 — 访客提交博客 (Priority: P3)

**Goal**: Visitor can submit a blog (title, createdAt, authorName, authorUrl) and see success confirmation

**Independent Test**: Navigate to `/submit`, fill form, submit, see success message

### Implementation

- [x] T017 [US1] Create `src/pages/BlogSubmitPage.tsx`: blog submission form with fields: 博客名称 (title, text input), 博客创建时间 (createdAt, datetime-local input), 博主名称 (authorName, text input), 博客地址 (authorUrl, url input), Submit button; calls validation utility, shows field-level error messages, calls blogService.submitBlog() on valid submit, shows success message with pending status after submission, redirects to `/status` for status check

---

## Phase 6: User Story 2 — 博客展示 (Priority: P4)

**Goal**: Visitor can view all published blogs sorted by submittedAt descending

**Independent Test**: Navigate to `/`, see published blogs listed, newest first

### Implementation

- [x] T018 [US2] Create `src/pages/BlogListPage.tsx`: displays all published blogs (blogService.getPublishedBlogs()), sorted by submittedAt DESC, each card shows title, authorName, authorUrl, submittedAt; uses sanitization utility for all text fields; shows empty state "暂无博客内容" when no blogs; card links to blog author's URL (opens in new tab)
- [x] T019 [US2] Set `/` route in `src/App.tsx` to render `BlogListPage`

---

## Phase 7: User Story 3 — 审核状态查询 (Priority: P5)

**Goal**: Visitor can search for their blog by title and see its current status

**Independent Test**: Navigate to `/status`, enter blog title, see matching blogs with status badges

### Implementation

- [x] T020 [US3] Create `src/pages/StatusQueryPage.tsx`: search form with title input, Search button; calls blogService.getBlogsByTitle(); displays results with title, authorName, status badge (pending=黄色, published=绿色, rejected=红色), submittedAt; shows "未找到相关博客" when no results; all text fields sanitized before display

---

## Phase 8: App Shell and Routing

**Purpose**: Wire everything together with React Router

- [x] T021 Configure `src/App.tsx`: setup React Router with routes: `/` → BlogListPage, `/submit` → BlogSubmitPage, `/status` → StatusQueryPage, `/admin/login` → AdminLoginPage, `/admin/review` → AdminReviewPage (protected); wrap with Header and Footer components; add `BrowserRouter`
- [x] T022 Update `src/main.tsx`: ensure it mounts App correctly with React 18 createRoot

---

## Phase 9: Polish & Cross-Cutting Concerns

- [x] T023 Verify all user-supplied text (title, authorName, authorUrl) is passed through sanitization utility before DOM insertion
- [x] T024 Test XSS prevention: ensure `<script>alert(1)</script>` entered in any form field renders as text, not executed
- [x] T025 Ensure admin review page correctly redirects unauthenticated users to `/admin/login`
- [x] T026 Add responsive Tailwind classes to all pages for mobile friendliness (container, mx-auto, px-4, etc.)
- [x] T027 Verify initial data loads correctly when localStorage is empty (first visit)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
  - Types (T005) → Services (T009, T010) → Hooks (T011)
  - Validation/Utils (T006, T007) → Services
- **User Stories (Phase 3–7)**: All depend on Foundational phase
  - Admin Login (Phase 3) → Admin Review (Phase 4) [sequential within admin flow]
  - Blog Submit (Phase 5), Blog List (Phase 6), Status Query (Phase 7): can run in parallel
- **App Shell (Phase 8)**: Depends on all page implementations — wire routing after pages exist
- **Polish (Phase 9)**: Depends on all user stories complete

### User Story Dependencies

- **US4 (Admin)**: Can start after Phase 2 — no dependency on other stories
- **US1 (Submit)**: Can start after Phase 2 — no dependency on other stories
- **US2 (List)**: Can start after Phase 2 — no dependency on other stories
- **US3 (Status)**: Can start after Phase 2 — no dependency on other stories

All 4 user stories can proceed in parallel after Foundational is complete.

### Within Each User Story

- Models before services (Phase 2 must come first)
- Core implementation before page wiring
- App shell last (Phase 8)

### Parallel Opportunities

- T005, T006, T007 (types, sanitization, validation) can run in parallel
- T012, T013 (Header, Footer) can run in parallel
- Phases 3–7 can all start in parallel after Phase 2

---

## MVP Scope

**Recommended**: Complete User Story 4 (Admin Login + Review) first, as it validates the complete data flow (submit → pending → approve → published). The admin flow exercises the entire blog lifecycle and is the most impactful demonstration of the system's functionality.

---

## Notes

- All user-supplied text MUST be sanitized with the `escapeHtml()` utility before rendering
- Admin routes must be protected with auth guard
- Status query searches by `title` (partial match, case-insensitive)
- Blogs sorted by `submittedAt` descending (newest first) on BlogListPage
