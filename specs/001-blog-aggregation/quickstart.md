# Quickstart: 博客聚合网站

## Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx        # Site navigation header
│   └── Footer.tsx        # Site footer
├── pages/                # Page-level components
│   ├── BlogListPage.tsx  # Homepage - published blogs list
│   ├── BlogSubmitPage.tsx # Blog submission form
│   ├── StatusQueryPage.tsx # Query review status by email
│   ├── AdminLoginPage.tsx  # Admin login
│   └── AdminReviewPage.tsx # Admin review dashboard
├── services/            # Data access layer
│   ├── blogService.ts   # Blog CRUD via localStorage
│   └── adminService.ts  # Admin authentication
├── types/               # TypeScript interfaces
│   └── index.ts         # All entity types
├── data/                # Initial mock data
│   └── initialData.ts   # Sample blog data
├── utils/               # Utility functions
│   ├── validation.ts    # Form validation
│   └── sanitization.ts  # XSS prevention
├── hooks/               # Custom React hooks
│   └── useAuth.ts       # Admin session hook
├── App.tsx              # Router and app shell
├── main.tsx             # Entry point
└── index.css            # Tailwind directives
```

---

## User Flows

### Visitor: Submit a Blog

1. Navigate to `/submit`
2. Fill in 博客名称, 博客创建时间, 博主名称, 博客地址
3. Click Submit
4. See success confirmation with "pending" status
5. (Later) Return to `/status` and search by blog title to check status

### Visitor: Read Published Blogs

1. Navigate to `/` (homepage)
2. See all published blogs sorted by date (newest first)
3. Click a blog to read full content

### Visitor: Check Review Status

1. Navigate to `/status`
2. Enter blog title used during submission
3. See all blogs matching that title and their statuses

### Admin: Review Blogs

1. Navigate to `/admin/login`
2. Log in with username `admin` and password `admin123`
3. See pending blogs list at `/admin/review`
4. For each blog: click Approve or Reject
5. Changes immediately reflected for visitors

---

## Initial Data

The app initializes with 3 sample blogs on first load:

| Title | Author | URL | Status |
|-------|--------|-----|--------|
| 欢迎访问博客聚合网站 | 系统管理员 | https://example.com/blog/welcome | published |
| 博客审核流程说明 | 系统管理员 | https://example.com/blog/review-process | pending |
| 示例被拒绝博客 | 测试用户 | https://example.com/blog/rejected-sample | rejected |

Admin credentials: `admin` / `admin123`

---

## Routes

| Path | Component | Access |
|------|-----------|--------|
| `/` | BlogListPage | Public |
| `/submit` | BlogSubmitPage | Public |
| `/status` | StatusQueryPage | Public |
| `/admin/login` | AdminLoginPage | Public |
| `/admin/review` | AdminReviewPage | Admin only (redirects if not logged in) |
