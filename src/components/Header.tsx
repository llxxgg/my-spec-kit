import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function Header() {
  const { isLoggedIn, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-600 hover:text-indigo-700">
          博客聚合
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/" className="text-gray-600 hover:text-indigo-600 transition-colors">
            博客展示
          </Link>
          <Link to="/submit" className="text-gray-600 hover:text-indigo-600 transition-colors">
            博客提交
          </Link>
          <Link to="/status" className="text-gray-600 hover:text-indigo-600 transition-colors">
            审核状态
          </Link>
          {isLoggedIn ? (
            <>
              <Link to="/admin/review" className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                审核管理
              </Link>
              <button
                onClick={logout}
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                退出
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="text-gray-500 hover:text-indigo-600 transition-colors">
              管理员登录
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
