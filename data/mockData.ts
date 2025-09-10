
import { User, Book, ListingType, Condition, Category, Conversation } from '../types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Alice Johnson', avatarUrl: 'https://picsum.photos/seed/alice/100/100', rating: 4.8, reviews: 25, location: 'Dhaka' },
  { id: 'u2', name: 'Bob Williams', avatarUrl: 'https://picsum.photos/seed/bob/100/100', rating: 4.5, reviews: 12, location: 'Chittagong' },
  { id: 'u3', name: 'Charlie Brown', avatarUrl: 'https://picsum.photos/seed/charlie/100/100', rating: 4.9, reviews: 40, location: 'Sylhet' },
  { id: 'u4', name: 'Diana Prince', avatarUrl: 'https://picsum.photos/seed/diana/100/100', rating: 4.7, reviews: 18, location: 'Dhaka' },
];

export const mockBooks: Book[] = [
  {
    id: 'b1',
    title: 'Computer Programming',
    author: 'Tamim Shahriar Subeen',
    category: Category.Engineering,
    condition: Condition.Good,
    listingType: ListingType.Sale,
    price: 250,
    imageUrl: 'https://picsum.photos/seed/book1/400/600',
    description: 'A great introductory book for programming in C. Perfect for first-year CSE students.',
    owner: mockUsers[0],
  },
  {
    id: 'b2',
    title: 'Guyton and Hall Textbook of Medical Physiology',
    author: 'John E. Hall',
    category: Category.Medical,
    condition: Condition.Used,
    listingType: ListingType.Swap,
    imageUrl: 'https://picsum.photos/seed/book2/400/600',
    description: 'The bible of medical physiology. Looking to swap for a good anatomy atlas.',
    owner: mockUsers[1],
  },
  {
    id: 'b3',
    title: 'Principles of Marketing',
    author: 'Philip Kotler',
    category: Category.Business,
    condition: Condition.New,
    listingType: ListingType.Sale,
    price: 800,
    imageUrl: 'https://picsum.photos/seed/book3/400/600',
    description: 'Brand new, unused book. Latest edition.',
    owner: mockUsers[2],
  },
  {
    id: 'b4',
    title: 'Feluda Somogro 1',
    author: 'Satyajit Ray',
    category: Category.Literature,
    condition: Condition.Fair,
    listingType: ListingType.Donate,
    imageUrl: 'https://picsum.photos/seed/book4/400/600',
    description: 'Classic detective stories. The cover is a bit worn, but pages are intact. Happy to donate to a fellow book lover.',
    owner: mockUsers[3],
  },
  {
    id: 'b5',
    title: 'Basic Electrical Engineering',
    author: 'V. K. Mehta',
    category: Category.Engineering,
    condition: Condition.Used,
    listingType: ListingType.Sale,
    price: 350,
    imageUrl: 'https://picsum.photos/seed/book5/400/600',
    description: 'Covers all fundamental concepts. Some highlighting inside.',
    owner: mockUsers[0],
  },
  {
    id: 'b6',
    title: 'Gitanjali',
    author: 'Rabindranath Tagore',
    category: Category.Literature,
    condition: Condition.Good,
    listingType: ListingType.Swap,
    imageUrl: 'https://picsum.photos/seed/book6/400/600',
    description: 'A collection of poems by the master himself. Interested in swapping for other Bengali classics.',
    owner: mockUsers[1],
  },
];


export const mockConversations: Conversation[] = [
    {
        id: 'c1',
        participant: mockUsers[1],
        book: mockBooks[0],
        lastMessage: 'Yes, it is available!',
        lastMessageTime: '10:30 AM',
        messages: [
            { id: 'm1', senderId: 'u2', text: 'Hi, is this book still available?', timestamp: '10:25 AM' },
            { id: 'm2', senderId: 'u1', text: 'Yes, it is available!', timestamp: '10:30 AM' },
        ]
    },
    {
        id: 'c2',
        participant: mockUsers[3],
        book: mockBooks[2],
        lastMessage: 'Great, I can meet you tomorrow.',
        lastMessageTime: 'Yesterday',
        messages: [
            { id: 'm3', senderId: 'u4', text: 'Interested in the marketing book. Can we negotiate the price?', timestamp: 'Yesterday' },
            { id: 'm4', senderId: 'u3', text: 'Sure, how about 750?', timestamp: 'Yesterday' },
            { id: 'm5', senderId: 'u4', text: 'Great, I can meet you tomorrow.', timestamp: 'Yesterday' },
        ]
    }
];

export const loggedInUser: User = mockUsers[0];
