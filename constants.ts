import { Product, Video, BlogPost } from './types';

export const HERO_TAGLINES = [
  "Where Science Meets the Future.",
  "Ancient Wisdom. Modern Science.",
  "Shop Knowledge. Stream Innovation.",
  "A World of Science, Technology & Vision."
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Quantum Core Processor',
    price: 1299.99,
    category: 'Technology',
    image: 'https://picsum.photos/id/1/400/400',
    rating: 4.9,
    description: 'Next-gen processing unit for advanced computations.'
  },
  {
    id: '2',
    name: 'Neon Haptic Gloves',
    price: 249.50,
    category: 'Wearables',
    image: 'https://picsum.photos/id/96/400/400',
    rating: 4.7,
    description: 'Feel the digital world with precise haptic feedback.'
  },
  {
    id: '3',
    name: 'Heritage Telescope',
    price: 899.00,
    category: 'Science',
    image: 'https://picsum.photos/id/111/400/400',
    rating: 4.8,
    description: 'Classic design meets modern optics.'
  },
  {
    id: '4',
    name: 'Neural Link Headset',
    price: 599.99,
    category: 'Wearables',
    image: 'https://picsum.photos/id/160/400/400',
    rating: 4.5,
    description: 'Direct brain-computer interface (Beta).'
  },
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'The Future of AI in 2050',
    creator: 'Dr. Sarah Connors',
    views: '1.2M',
    duration: '14:20',
    thumbnail: 'https://picsum.photos/id/201/600/340',
    category: 'Futurism'
  },
  {
    id: '2',
    title: 'Restoring Ancient Manuscripts',
    creator: 'Heritage Labs',
    views: '850K',
    duration: '22:15',
    thumbnail: 'https://picsum.photos/id/202/600/340',
    category: 'Heritage'
  },
  {
    id: '3',
    title: 'Space Elevator: Fact or Fiction?',
    creator: 'Cosmos Daily',
    views: '2.1M',
    duration: '10:05',
    thumbnail: 'https://picsum.photos/id/203/600/340',
    category: 'Space'
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'Bridging the Gap: Biology & Silicon',
    author: 'Alex V.',
    date: 'Oct 12, 2024',
    excerpt: 'How organic computing is changing the landscape of modern processors.',
    image: 'https://picsum.photos/id/210/600/300',
    category: 'Research'
  },
  {
    id: '2',
    title: 'The Lost Archives of Sharshi',
    author: 'Historian X',
    date: 'Oct 10, 2024',
    excerpt: 'Uncovering the digital artifacts of the pre-AI era.',
    image: 'https://picsum.photos/id/211/600/300',
    category: 'Heritage'
  }
];
