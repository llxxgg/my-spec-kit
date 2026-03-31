import { useState } from 'react';
import type { Blog } from '../types';
import { blogService } from '../services/blogService';
import { escapeHtml } from '../utils/sanitization';

const STATUS_LABELS: Record<string, { label: string; badge: string }> = {
  pending: { label: '待审核', badge: 'bg-yellow-100 text-yellow-700' },
  published: { label: '已通过', badge: 'bg-green-100 text-green-700' },
  rejected: { label: '已驳回', badge: 'bg-red-100 text-red-700' },
};

export function StatusQueryPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Blog[]>([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!query.trim()) {
      setError('请输入博客名称');
      return;
    }
    setSearched(true);
    setResults(blogService.getBlogsByTitle(query));
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">审核状态查询</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="请输入您提交的博客名称"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            查询
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      {searched && results.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          未找到相关博客
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((blog) => {
            const status = STATUS_LABELS[blog.status];
            return (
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
                      提交时间：{new Date(blog.submittedAt).toLocaleString('zh-CN')}
                    </p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${status.badge}`}>
                    {status.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
