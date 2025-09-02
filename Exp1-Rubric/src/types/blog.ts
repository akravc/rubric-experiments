export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedDate: Date;
  updatedDate?: Date;
  status: 'draft' | 'published' | 'archived';
  tags: string[];
  viewCount: number;
  commentCount: number;
  featured: boolean;
}

export interface UserInfo {
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'editor' | 'author';
}

export interface DashboardStats {
  totalPosts: number;
  totalViews: number;
  totalComments: number;
  publishedToday: number;
}
