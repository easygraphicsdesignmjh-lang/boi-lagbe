
import React, { useState } from 'react';
import { Book, ListingType } from '../types';
import Icon from './Icon';
import { Link } from 'react-router-dom';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const getTagColor = (listingType: ListingType) => {
    switch (listingType) {
      case ListingType.Sale:
        return 'bg-blue-100 text-blue-800';
      case ListingType.Swap:
        return 'bg-purple-100 text-purple-800';
      case ListingType.Donate:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col">
      <div className="relative">
        <Link to={`/book/${book.id}`} className="block">
          <img src={book.imageUrl} alt={book.title} className="w-full h-48 object-cover" />
        </Link>
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className="absolute top-2 right-2 bg-white/70 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:text-red-500 transition-colors"
        >
          <Icon name="heart" className={`w-5 h-5 ${isBookmarked ? 'text-red-500 fill-current' : ''}`} />
        </button>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <span className={`text-xs font-semibold px-2 py-1 rounded-full self-start ${getTagColor(book.listingType)}`}>
          {book.listingType}
        </span>
        <h3 className="text-lg font-bold mt-2 text-gray-800 truncate">
           <Link to={`/book/${book.id}`} className="hover:text-blue-600">{book.title}</Link>
        </h3>
        <p className="text-sm text-gray-600 mt-1">{book.author}</p>
        <div className="mt-auto pt-4 flex justify-between items-center">
          <p className="text-lg font-bold text-blue-600">
            {book.listingType === ListingType.Sale ? `৳${book.price}` : book.listingType}
          </p>
          <div className="flex items-center text-sm text-gray-500">
            <Icon name="location" className="w-4 h-4 mr-1" />
            <span>{book.owner.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
