import { v4 as uuidv4 } from 'uuid';
import type { Blog, BlogInput } from '../types';
import { INITIAL_BLOGS } from '../data/initialData';

const STORAGE_KEY = 'blogs';

function loadBlogs(): Blog[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const initial = INITIAL_BLOGS;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(stored) as Blog[];
}

function saveBlogs(blogs: Blog[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

class BlogService {
  getAllBlogs(): Blog[] {
    return loadBlogs();
  }

  getPublishedBlogs(): Blog[] {
    return loadBlogs()
      .filter((b) => b.status === 'published')
      .sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
      );
  }

  getPendingBlogs(): Blog[] {
    return loadBlogs().filter((b) => b.status === 'pending');
  }

  getBlogById(id: string): Blog | undefined {
    return loadBlogs().find((b) => b.id === id);
  }

  getBlogsByTitle(title: string): Blog[] {
    const lower = title.toLowerCase();
    return loadBlogs().filter((b) => b.title.toLowerCase().includes(lower));
  }

  submitBlog(input: BlogInput): Blog {
    const blogs = loadBlogs();
    const newBlog: Blog = {
      id: uuidv4(),
      title: input.title,
      createdAt: input.createdAt,
      authorName: input.authorName,
      authorUrl: input.authorUrl,
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };
    blogs.push(newBlog);
    saveBlogs(blogs);
    return newBlog;
  }

  approveBlog(id: string): void {
    const blogs = loadBlogs();
    const blog = blogs.find((b) => b.id === id);
    if (blog) {
      blog.status = 'published';
      blog.reviewedAt = new Date().toISOString();
      blog.reviewedBy = 'admin';
      saveBlogs(blogs);
    }
  }

  rejectBlog(id: string): void {
    const blogs = loadBlogs();
    const blog = blogs.find((b) => b.id === id);
    if (blog) {
      blog.status = 'rejected';
      blog.reviewedAt = new Date().toISOString();
      blog.reviewedBy = 'admin';
      saveBlogs(blogs);
    }
  }
}

export const blogService = new BlogService();
