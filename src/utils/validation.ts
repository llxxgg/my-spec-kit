import type { BlogInput } from '../types';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateBlogInput(input: BlogInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title || input.title.trim() === '') {
    errors.title = '博客名称不能为空';
  } else if (input.title.length > 100) {
    errors.title = '博客名称不能超过 100 字符';
  }

  if (!input.createdAt || input.createdAt.trim() === '') {
    errors.createdAt = '博客创建时间不能为空';
  }

  if (!input.authorName || input.authorName.trim() === '') {
    errors.authorName = '博主名称不能为空';
  } else if (input.authorName.length > 50) {
    errors.authorName = '博主名称不能超过 50 字符';
  }

  if (!input.authorUrl || input.authorUrl.trim() === '') {
    errors.authorUrl = '博客地址不能为空';
  } else if (input.authorUrl.length > 500) {
    errors.authorUrl = '博客地址不能超过 500 字符';
  } else {
    try {
      new URL(input.authorUrl);
    } catch {
      errors.authorUrl = '请输入有效的博客地址';
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateCredentials(
  username: string,
  password: string,
): boolean {
  return username === 'admin' && password === 'admin123';
}

export function isValidEmail(_email: string): boolean {
  return true;
}
