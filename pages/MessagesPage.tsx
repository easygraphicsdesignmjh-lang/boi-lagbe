
import React, { useState } from 'react';
import { mockConversations, loggedInUser } from '../data/mockData';
import { Conversation, Message } from '../types';
import Icon from '../components/Icon';

const MessagesPage: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(mockConversations[0]);

  const ChatWindow: React.FC<{ conversation: Conversation }> = ({ conversation }) => {
    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center p-3 border-b border-gray-200">
          <img src={conversation.participant.avatarUrl} alt={conversation.participant.name} className="w-10 h-10 rounded-full" />
          <div className="ml-3">
            <p className="font-semibold text-gray-800">{conversation.participant.name}</p>
            <p className="text-sm text-gray-500">Regarding: {conversation.book.title}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
          {conversation.messages.map((message: Message) => (
            <div key={message.id} className={`flex my-2 ${message.senderId === loggedInUser.id ? 'justify-end' : 'justify-start'}`}>
              <div className={`rounded-lg px-4 py-2 max-w-xs lg:max-w-md ${message.senderId === loggedInUser.id ? 'bg-blue-500 text-white' : 'bg-white text-gray-800 shadow-sm'}`}>
                <p>{message.text}</p>
                <p className={`text-xs mt-1 ${message.senderId === loggedInUser.id ? 'text-blue-100' : 'text-gray-400'}`}>{message.timestamp}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="relative">
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full pr-12 pl-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition">
              <Icon name="send" className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  const ConversationList: React.FC = () => {
    return(
        <div>
        {mockConversations.map(convo => (
            <div
              key={convo.id}
              onClick={() => setSelectedConversation(convo)}
              className={`flex items-center p-3 cursor-pointer transition-colors ${selectedConversation?.id === convo.id ? 'bg-blue-50' : 'hover:bg-gray-100'}`}
            >
              <img src={convo.participant.avatarUrl} alt={convo.participant.name} className="w-12 h-12 rounded-full" />
              <div className="ml-4 flex-1">
                <div className="flex justify-between">
                  <p className="font-bold text-gray-800">{convo.participant.name}</p>
                  <p className="text-xs text-gray-500">{convo.lastMessageTime}</p>
                </div>
                <p className="text-sm text-gray-600 truncate">{convo.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
    );
  };


  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Sidebar for conversations (visible on medium screens and up) */}
      <div className={`w-full md:w-1/3 border-r border-gray-200 overflow-y-auto ${selectedConversation ? 'hidden md:block' : 'block'}`}>
         <div className="p-4 border-b">
             <h1 className="text-xl font-bold">Messages</h1>
         </div>
        <ConversationList />
      </div>
      
      {/* Chat window */}
      <div className={`w-full md:w-2/3 ${selectedConversation ? 'block' : 'hidden md:flex'} items-center justify-center`}>
        {selectedConversation ? (
          <ChatWindow conversation={selectedConversation} />
        ) : (
          <div className="text-center text-gray-500">
            <Icon name="chat" className="w-16 h-16 mx-auto text-gray-300" />
            <p className="mt-2">Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;

