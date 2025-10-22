export interface Post {
  id: string;
  title: string;
  content: string;
  mediaUrls?: string[];
  createdAt: Date;
}

export interface User {
  id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  isAdmin: boolean;
}