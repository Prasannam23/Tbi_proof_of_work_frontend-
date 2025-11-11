import {
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Menu,
  MessageCircle,
} from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const UserListItem = ({ user, isActive, onClick, unReadMessage }) => {
  const searchParams = useSearchParams();
  const currentUser = searchParams.get('user');
  const getRoleBadge = role => {
    switch (role) {
      case 'admin':
        return (
          <span className="rounded bg-red-100 px-2 py-1 text-xs text-red-800">
            Admin
          </span>
        );
      case 'founder':
        return (
          <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-800">
            Founder
          </span>
        );
      case 'incubation_manager':
        return (
          <span className="rounded bg-purple-100 px-2 py-1 text-xs text-purple-800">
            Inc. Mgr
          </span>
        );
      case 'program_manager':
        return (
          <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-800">
            Prog. Mgr
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`cursor-pointer border-b border-gray-100 p-3 transition-all duration-200 ${
        currentUser == user.id
          ? 'border-l-4 border-l-blue-500 bg-blue-50'
          : 'hover:bg-gray-50'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center">
        <div className="relative">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-300">
              <span className="text-xl text-gray-600">
                {user.name.charAt(0)}
              </span>
            </div>
          )}

          {isActive && (
            <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500"></div>
          )}
        </div>

        <div className="ml-3 flex-1">
          <div className="flex items-start justify-between">
            <h3
              className={`text-sm ${unReadMessage ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}
            >
              {user.name}
            </h3>
            <span className="text-xs text-gray-500">
              {user.lastMessageTime || ''}
            </span>
          </div>

          <div className="flex items-center text-sm text-gray-500">
            {user.startupName && (
              <span
                className={`mr-2 truncate ${unReadMessage ? 'font-semibold' : ''}`}
              >
                {user.startupName}
              </span>
            )}
            {getRoleBadge(user.role)}
          </div>

          {user.lastMessage && (
            <div className="mt-1 flex items-center">
              <p
                className={`truncate text-sm ${unReadMessage ? 'font-semibold text-gray-800' : 'text-gray-500'}`}
              >
                {user.lastMessage}
              </p>
              {unReadMessage && (
                <span className="ml-2 h-2 w-2 rounded-full bg-blue-500"></span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserListItem;
