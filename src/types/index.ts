export type BlogStatus = 'pending' | 'published' | 'rejected';

export type ReviewAction = 'approve' | 'reject';

export interface Blog {
  id: string;
  title: string;
  createdAt: string;
  authorName: string;
  authorUrl: string;
  submittedAt: string;
  status: BlogStatus;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface BlogInput {
  title: string;
  createdAt: string;
  authorName: string;
  authorUrl: string;
}

export interface Admin {
  username: string;
  password: string;
}

export interface ReviewOperation {
  blogId: string;
  action: ReviewAction;
  reviewedAt: string;
  reviewer: string;
}

export interface AdminSession {
  loggedIn: boolean;
  username: string;
}
