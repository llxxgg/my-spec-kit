import { useEffect, useState } from 'react';
import type { Blog } from '../types';
import { blogService } from '../services/blogService';
import { escapeHtml } from '../utils/sanitization';

export function BlogListPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    setBlogs(blogService.getPublishedBlogs());
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">博客展示</h1>
      {blogs.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          暂无博客内容
        </div>
      ) : (
        <div className="grid gap-4">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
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
                  <p className="text-sm text-gray-400 mt-2">
                    提交时间：{new Date(blog.submittedAt).toLocaleString('zh-CN')}
                  </p>
                </div>
                <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full shrink-0">
                  已发布
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
