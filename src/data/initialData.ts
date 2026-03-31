import type { Blog } from '../types';

export const INITIAL_BLOGS: Blog[] = [
  {
    id: 'sample-1',
    title: '欢迎访问博客聚合网站',
    createdAt: new Date(Date.now() - 90000000).toISOString(),
    authorName: '系统管理员',
    authorUrl: 'https://example.com/blog/welcome',
    submittedAt: new Date(Date.now() - 86400000).toISOString(),
    status: 'published',
    reviewedAt: new Date(Date.now() - 82800000).toISOString(),
    reviewedBy: 'admin',
  },
  {
    id: 'sample-2',
    title: '博客审核流程说明',
    createdAt: new Date(Date.now() - 50000000).toISOString(),
    authorName: '系统管理员',
    authorUrl: 'https://example.com/blog/review-process',
    submittedAt: new Date(Date.now() - 43200000).toISOString(),
    status: 'pending',
  },
  {
    id: 'sample-3',
    title: '示例被拒绝博客',
    createdAt: new Date(Date.now() - 180000000).toISOString(),
    authorName: '测试用户',
    authorUrl: 'https://example.com/blog/rejected-sample',
    submittedAt: new Date(Date.now() - 172800000).toISOString(),
    status: 'rejected',
    reviewedAt: new Date(Date.now() - 169200000).toISOString(),
    reviewedBy: 'admin',
  },
];
