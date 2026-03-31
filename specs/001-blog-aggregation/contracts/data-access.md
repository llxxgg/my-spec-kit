# Contracts: 博客聚合网站

## Storage Service Interface

All data access goes through the `BlogService` abstraction.

### BlogService

```typescript
interface BlogService {
  // Query
  getAllBlogs(): Blog[];
  getPublishedBlogs(): Blog[];           // status === 'published'
  getPendingBlogs(): Blog[];              // status === 'pending'
  getBlogById(id: string): Blog | undefined;
  getBlogsByTitle(title: string): Blog[];  // Search by blog title

  // Mutation
  submitBlog(input: BlogInput): Blog;    // Creates with status='pending'
  approveBlog(id: string): void;          // Sets status='published'
  rejectBlog(id: string): void;          // Sets status='rejected'
}

interface BlogInput {
  title: string;
  createdAt: string;
  authorName: string;
  authorUrl: string;
}
```

---

## Page → Component Contracts

### BlogListPage

```typescript
// Receives from BlogService
interface BlogListPageProps {
  blogs: Blog[];           // Only published, sorted by submittedAt DESC
  isEmpty: boolean;        // true when no published blogs
}
```

### BlogSubmitPage

```typescript
// Receives from BlogService
interface BlogSubmitPageProps {
  onSubmit: (input: BlogInput) => Promise<void>;  // Submit handler
}

// Returns to caller
interface BlogSubmitResult {
  success: boolean;
  blog?: Blog;
  error?: string;
}
```

### StatusQueryPage

```typescript
// Receives from BlogService
interface StatusQueryPageProps {
  searchByTitle: (title: string) => Blog[];  // Query handler
}

// Returns
interface StatusQueryResult {
  blogs: Blog[];           // All blogs matching that title
  title: string;
  isEmpty: boolean;         // true when no blogs found
}
```

### AdminLoginPage

```typescript
// Receives from AdminService
interface AdminLoginPageProps {
  onLogin: (username: string, password: string) => Promise<boolean>;  // Returns true if valid
}
```

### AdminReviewPage

```typescript
// Receives from BlogService
interface AdminReviewPageProps {
  pendingBlogs: Blog[];                    // All pending blogs
  onApprove: (id: string) => void;        // Approve handler
  onReject: (id: string) => void;         // Reject handler
}
```

---

## Data Initialization Contract

On first load (when `blogs` key is empty in localStorage), the app MUST initialize with sample data:

```typescript
const INITIAL_BLOGS: Blog[] = [
  {
    id: 'sample-1',
    title: '欢迎访问博客聚合网站',
    createdAt: new Date(Date.now() - 90000000).toISOString(),  // ~25h ago
    authorName: '系统管理员',
    authorUrl: 'https://example.com/blog/welcome',
    submittedAt: new Date(Date.now() - 86400000).toISOString(),  // 1 day ago
    status: 'published',
    reviewedAt: new Date(Date.now() - 82800000).toISOString(),   // 23h ago
    reviewedBy: 'admin'
  },
  {
    id: 'sample-2',
    title: '博客审核流程说明',
    createdAt: new Date(Date.now() - 50000000).toISOString(),  // ~14h ago
    authorName: '系统管理员',
    authorUrl: 'https://example.com/blog/review-process',
    submittedAt: new Date(Date.now() - 43200000).toISOString(),  // 12h ago
    status: 'pending'
  },
  {
    id: 'sample-3',
    title: '示例被拒绝博客',
    createdAt: new Date(Date.now() - 180000000).toISOString(), // ~2 days ago
    authorName: '测试用户',
    authorUrl: 'https://example.com/blog/rejected-sample',
    submittedAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    status: 'rejected',
    reviewedAt: new Date(Date.now() - 169200000).toISOString(),   // 47h ago
    reviewedBy: 'admin'
  }
];
```

---

## Security Contract

All user-supplied text rendered in the UI MUST be escaped to prevent XSS. The following fields are considered untrusted and MUST be sanitized before display:

- `Blog.title`
- `Blog.authorName`
- `Blog.authorUrl`

The `createdAt` field is ISO timestamp and safe; `submittedAt` is auto-generated and safe.
