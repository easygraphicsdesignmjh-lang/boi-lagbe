
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockBooks } from '../data/mockData';
import Icon from '../components/Icon';
import { ListingType } from '../types';

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const book = mockBooks.find(b => b.id === id);

  if (!book) {
    return <div className="text-center py-20">Book not found!</div>;
  }

  const getActionText = () => {
    switch (book.listingType) {
      case ListingType.Sale:
        return `Buy for ৳${book.price}`;
      case ListingType.Swap:
        return 'Offer a Swap';
      case ListingType.Donate:
        return 'Request Donation';
    }
  };

  const getActionColor = () => {
     switch (book.listingType) {
      case ListingType.Sale:
        return 'bg-blue-600 hover:bg-blue-700';
      case ListingType.Swap:
        return 'bg-purple-600 hover:bg-purple-700';
      case ListingType.Donate:
        return 'bg-green-600 hover:bg-green-700';
    }
  }

  return (
    <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
             <div className="bg-white md:shadow-lg md:rounded-lg">
                <div className="p-4 fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-30 md:hidden">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
                        <Icon name="back" className="w-6 h-6 text-gray-700" />
                    </button>
                </div>
                <div className="md:flex">
                    <div className="md:w-1/2 p-4 pt-20 md:pt-4 flex justify-center items-center">
                        <img src={book.imageUrl} alt={book.title} className="rounded-lg shadow-lg w-full max-w-sm object-cover" />
                    </div>
                    <div className="md:w-1/2 p-6 flex flex-col justify-between">
                        <div>
                            <span className="text-sm font-semibold text-blue-600">{book.category}</span>
                            <h1 className="text-3xl font-bold text-gray-900 mt-1">{book.title}</h1>
                            <p className="text-lg text-gray-600 mt-2">{book.author}</p>
                            
                            <div className="flex items-center mt-4">
                                <span className="text-yellow-500 flex items-center">
                                    {[...Array(Math.round(book.owner.rating))].map((_, i) => <Icon key={i} name="star" className="w-5 h-5 fill-current" />)}
                                    {[...Array(5 - Math.round(book.owner.rating))].map((_, i) => <Icon key={i} name="star" className="w-5 h-5" />)}
                                </span>
                                <span className="text-gray-600 ml-2 text-sm">({book.owner.reviews} reviews)</span>
                            </div>

                            <p className="text-gray-700 mt-6">{book.description}</p>

                            <div className="mt-6 space-y-2 text-sm text-gray-800">
                                <p><span className="font-semibold">Condition:</span> {book.condition}</p>
                                <p><span className="font-semibold">Listing Type:</span> {book.listingType}</p>
                            </div>
                        </div>

                        <div className="mt-8">
                             <div className="flex items-center p-4 bg-gray-100 rounded-lg">
                                <img src={book.owner.avatarUrl} alt={book.owner.name} className="w-12 h-12 rounded-full" />
                                <div className="ml-4">
                                    <p className="font-bold text-gray-800">{book.owner.name}</p>
                                    <p className="text-sm text-gray-600">{book.owner.location}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 md:hidden">
                    <button className={`w-full py-3 rounded-lg text-white font-bold text-lg shadow-md transition-transform transform hover:scale-105 ${getActionColor()}`}>
                        {getActionText()}
                    </button>
                    <button className="w-full mt-3 py-3 rounded-lg text-blue-600 font-bold bg-blue-100 hover:bg-blue-200 transition-colors">
                        Message Seller
                    </button>
                </div>

             </div>
        </div>
        <div className="hidden md:flex fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t p-4 justify-center z-30">
            <div className="w-full max-w-4xl flex space-x-4">
                <button className="flex-1 py-3 rounded-lg text-blue-600 font-bold bg-blue-100 hover:bg-blue-200 transition-colors">
                    Message Seller
                </button>
                <button className={`flex-1 py-3 rounded-lg text-white font-bold text-lg shadow-md transition-transform transform hover:scale-105 ${getActionColor()}`}>
                    {getActionText()}
                </button>
            </div>
        </div>
    </div>
  );
};

export default BookDetailsPage;
