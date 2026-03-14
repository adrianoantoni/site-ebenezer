
export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  tags: string[];
  likes: number;
  loves: number;
  // userReaction: 'like' | 'love' | null;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  imageUrl: string;
  type: 'default' | 'excursion';
  maxCapacity?: number;
  likes: number;
  loves: number;
  registrations?: EventRegistration[];
}

export interface EventRegistration {
  id: string;
  eventId: string;
  name: string;
  phone: string;
  email?: string;
  guardianName?: string;
  depositCode: string;
  paymentProofUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Ministry {
  id: string;
  name: string;
  description: string;
  leader: string;
  leaderRole?: string;
  imageUrl: string;
}

export interface Comment {
  id: string;
  postId: string; // Used as generic Target ID (Post or Event)
  author: string;
  content: string;
  date: string;
  isFlagged: boolean;
  likes: number;
  loves: number;
  // userReaction: 'like' | 'love' | null; // Not tracked in DB currently
  replies: Comment[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'user';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  read: boolean;
}

export interface ServiceTime {
  id: string;
  day: string;
  time: string;
  description: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  type: 'pastor' | 'member';
  priority: number;
  bio?: string;
}

export interface SiteSettings {
  name: string;
  logoUrl: string;
  heroImageUrl: string;
  email: string;
  phone: string;
  address: string;

  // About Page Content
  history: string;
  mission: string;
  vision: string;
  leaders: Leader[];
  subtitle?: string;
  adminSuffix?: string;
  serviceTimes: ServiceTime[];
}

export interface GlobalNotification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  active: boolean;
  createdAt: string;
}

export interface DailyVisit {
  date: string;
  count: number;
}

export interface SiteStats {
  visits: number;
  activeMembers: number;
  sermonsCount: number;
  dailyVisits?: DailyVisit[];
  userGrowth?: { date: string, count: number }[];
  registrationGrowth?: { date: string, count: number }[];
  totals?: {
    users: number;
    events: number;
    registrations: number;
    posts: number;
  };
}

export interface GalleryImage {
  id: string;
  albumId: string;
  imageUrl: string;
  type: 'image' | 'video';
  createdAt: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description?: string;
  images: GalleryImage[];
  createdAt: string;
}

// Bible Types
export interface BibleBook {
  name: string;
  search: string; // English name for API
  chapters: number;
  testament: 'VT' | 'NT';
}

export interface BibleVerse {
  verse: number;
  text: string;
}
