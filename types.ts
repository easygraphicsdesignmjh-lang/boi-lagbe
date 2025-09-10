
export enum ListingType {
  Sale = 'For Sale',
  Swap = 'For Swap',
  Donate = 'For Donate',
}

export enum Condition {
  New = 'New',
  Used = 'Used',
  Good = 'Good',
  Fair = 'Fair',
}

export enum Category {
  Engineering = 'Engineering',
  Medical = 'Medical',
  Business = 'Business',
  Arts = 'Arts',
  Science = 'Science',
  Literature = 'Literature',
  Comics = 'Comics',
  Other = 'Other',
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  reviews: number;
  location: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: Category;
  condition: Condition;
  listingType: ListingType;
  price?: number;
  imageUrl: string;
  description: string;
  owner: User;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participant: User;
  book: Book;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
}
