import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Blog } from '../types';
import { blogService } from '../services/blogService';
import { useAuth } from '../hooks/useAuth';
import { escapeHtml } from '../utils/sanitization';

export function AdminReviewPage() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [pendingBlogs, setPendingBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/admin/login');
      return;
    }
    setPendingBlogs(blogService.getPendingBlogs());
  }, [isLoggedIn, navigate]);

  function handleApprove(id: string) {
    blogService.approveBlog(id);
    setPendingBlogs(blogService.getPendingBlogs());
  }

  function handleReject(id: string) {
    blogService.rejectBlog(id);
    setPendingBlogs(blogService.getPendingBlogs());
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">博客审核</h1>
      {pendingBlogs.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          暂无待审核的博客
        </div>
      ) : (
        <div className="space-y-4">
          {pendingBlogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {escapeHtml(blog.title)}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    博主：{escapeHtml(blog.authorName)}
                  </p>
                  <p className="text-sm text-gray-500">
                    博客地址：<a
                      href={escapeHtml(blog.authorUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline"
                    >
                      {escapeHtml(blog.authorUrl)}
                    </a>
                  </p>
                  <p className="text-sm text-gray-500">
                    创建时间：{new Date(blog.createdAt).toLocaleString('zh-CN')}
                  </p>
                  <p className="text-sm text-gray-500">
                    提交时间：{new Date(blog.submittedAt).toLocaleString('zh-CN')}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => handleApprove(blog.id)}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    通过
                  </button>
                  <button
                    onClick={() => handleReject(blog.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                  >
                    拒绝
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
