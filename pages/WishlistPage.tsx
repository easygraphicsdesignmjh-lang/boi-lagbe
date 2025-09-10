
import React from 'react';
import BookCard from '../components/BookCard';
import { mockBooks } from '../data/mockData';
import Icon from '../components/Icon';

const WishlistPage: React.FC = () => {
  // For demonstration, we'll show a few books as wishlisted.
  // In a real app, this would come from user state.
  const wishlistedBooks = [mockBooks[1], mockBooks[3], mockBooks[4]];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>
        
        {wishlistedBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {wishlistedBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Icon name="bookmark" className="w-16 h-16 mx-auto text-gray-300" />
            <h2 className="mt-4 text-xl font-semibold text-gray-700">Your wishlist is empty</h2>
            <p className="mt-2 text-gray-500">Tap the heart icon on a book to add it to your wishlist.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
