import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogService } from '../services/blogService';
import { validateBlogInput } from '../utils/validation';
import type { BlogInput } from '../types';

export function BlogSubmitPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<BlogInput>({
    title: '',
    createdAt: '',
    authorName: '',
    authorUrl: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateBlogInput(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    blogService.submitBlog(form);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">提交成功！</h2>
          <p className="text-gray-600 mb-6">
            您的博客已提交，当前状态为「待审核」，审核结果将在审核状态页面显示。
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate('/status')}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              查看审核状态
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">博客提交</h1>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              博客名称 <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              maxLength={100}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.title ? 'border-red-400' : 'border-gray-300'
              }`}
              placeholder="请输入博客名称"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-500">{errors.title}</p>
            )}
          </div>

          <div>
            <label htmlFor="createdAt" className="block text-sm font-medium text-gray-700 mb-1">
              博客创建时间 <span className="text-red-500">*</span>
            </label>
            <input
              id="createdAt"
              name="createdAt"
              type="datetime-local"
              value={form.createdAt}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.createdAt ? 'border-red-400' : 'border-gray-300'
              }`}
            />
            {errors.createdAt && (
              <p className="mt-1 text-sm text-red-500">{errors.createdAt}</p>
            )}
          </div>

          <div>
            <label htmlFor="authorName" className="block text-sm font-medium text-gray-700 mb-1">
              博主名称 <span className="text-red-500">*</span>
            </label>
            <input
              id="authorName"
              name="authorName"
              type="text"
              value={form.authorName}
              onChange={handleChange}
              maxLength={50}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.authorName ? 'border-red-400' : 'border-gray-300'
              }`}
              placeholder="请输入博主名称"
            />
            {errors.authorName && (
              <p className="mt-1 text-sm text-red-500">{errors.authorName}</p>
            )}
          </div>

          <div>
            <label htmlFor="authorUrl" className="block text-sm font-medium text-gray-700 mb-1">
              博客地址 <span className="text-red-500">*</span>
            </label>
            <input
              id="authorUrl"
              name="authorUrl"
              type="url"
              value={form.authorUrl}
              onChange={handleChange}
              maxLength={500}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.authorUrl ? 'border-red-400' : 'border-gray-300'
              }`}
              placeholder="https://example.com/blog"
            />
            {errors.authorUrl && (
              <p className="mt-1 text-sm text-red-500">{errors.authorUrl}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-6"
          >
            提交博客
          </button>
        </form>
      </div>
    </div>
  );
}
