export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  description: string;
}

export interface Video {
  id: string;
  title: string;
  creator: string;
  views: string;
  thumbnail: string;
  duration: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  image: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'user';
  email: string;
}

export enum PageRoute {
  HOME = '/',
  SHOP = '/shop',
  WATCH = '/watch',
  HOPE = '/hope',
  SERVICES = '/services',
  BLOG = '/blog',
  ABOUT = '/about',
  CONTACT = '/contact',
  ADMIN = '/admin'
}
