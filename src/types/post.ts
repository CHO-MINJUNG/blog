export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  category: string;
  tags: string[];
  readingTime: number;
  slug: string;
}
