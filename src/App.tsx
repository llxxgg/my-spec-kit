import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BlogListPage } from './pages/BlogListPage';
import { BlogSubmitPage } from './pages/BlogSubmitPage';
import { StatusQueryPage } from './pages/StatusQueryPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminReviewPage } from './pages/AdminReviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<BlogListPage />} />
            <Route path="/submit" element={<BlogSubmitPage />} />
            <Route path="/status" element={<StatusQueryPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/review" element={<AdminReviewPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
