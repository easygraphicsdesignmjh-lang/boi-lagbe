
import React, { useState } from 'react';
import { loggedInUser, mockBooks } from '../data/mockData';
import Icon from '../components/Icon';
import BookCard from '../components/BookCard';

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('listings');
  const userBooks = mockBooks.filter(book => book.owner.id === loggedInUser.id);

  const renderContent = () => {
    switch (activeTab) {
      case 'listings':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {userBooks.length > 0 ? (
                userBooks.map(book => <BookCard key={book.id} book={book} />)
            ) : (
                <p className="col-span-full text-center text-gray-500 py-8">You have no active listings.</p>
            )}
          </div>
        );
      case 'swaps':
        return <div className="text-center text-gray-500 py-8">Your swap history is empty.</div>;
      case 'donations':
        return <div className="text-center text-gray-500 py-8">You have not made or received any donations.</div>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-b-lg p-6">
          <div className="flex flex-col items-center sm:flex-row">
            <img
              src={loggedInUser.avatarUrl}
              alt={loggedInUser.name}
              className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
            />
            <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
              <h1 className="text-3xl font-bold text-gray-900">{loggedInUser.name}</h1>
              <p className="text-gray-600 mt-1">{loggedInUser.location}</p>
              <div className="flex items-center justify-center sm:justify-start mt-2">
                <div className="flex text-yellow-500">
                  {[...Array(Math.round(loggedInUser.rating))].map((_, i) => <Icon key={i} name="star" className="w-5 h-5 fill-current" />)}
                  {[...Array(5 - Math.round(loggedInUser.rating))].map((_, i) => <Icon key={i} name="star" className="w-5 h-5" />)}
                </div>
                <span className="text-gray-600 ml-2">
                  {loggedInUser.rating.toFixed(1)} ({loggedInUser.reviews} reviews)
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 px-4 sm:px-0">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('listings')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'listings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Listings
              </button>
              <button
                onClick={() => setActiveTab('swaps')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'swaps'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Swap History
              </button>
              <button
                onClick={() => setActiveTab('donations')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'donations'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Donations
              </button>
            </nav>
          </div>
          <div className="py-6">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
