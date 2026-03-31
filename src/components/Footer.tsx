export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
        <p>博客聚合网站 &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
