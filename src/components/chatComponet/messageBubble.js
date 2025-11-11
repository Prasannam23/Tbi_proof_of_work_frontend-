import { fetchMessages } from '@/store/Action/chatAction';
import { socketMarkAsSeen } from '@/store/webSocketAction/webSocketAction';
import {
  MessageCircle,
  Menu,
  ChevronUp,
  MoreVertical,
  Copy,
  Trash,
  Check,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
export const MessageBubble = ({
  message,
  currentUserId,
  formatDate,
  handleDeleteMessage,
}) => {
  const isSentByMe = message?.senderId !== currentUserId;
  const [showActions, setShowActions] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const dropdownRef = useRef(null);
  useEffect(() => {
    if (message?.senderId == currentUserId && !message?.isSeen) {
      socketMarkAsSeen(message.id);
    }
  }, [message?.id]);
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDelete = e => {
    handleDeleteMessage(message?.id);
    setDropdownOpen(false);
  };

  const handleCopy = e => {
    e.stopPropagation();
    navigator.clipboard.writeText(message.message);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
    setDropdownOpen(false);
  };

  // Format date for the message header
  const formatFullDate = dateString => {
    const date = new Date(dateString);
    return date.toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`group mt-4 flex ${isSentByMe ? 'justify-end' : 'justify-start'} relative mb-2`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => {
        setShowActions(false);
        if (!dropdownOpen) setCopySuccess(false);
      }}
    >
      {/* Date tooltip */}
      <div
        className={`absolute -top-6 rounded bg-white px-2 py-1 text-xs text-gray-500 shadow-sm transition-opacity duration-200 ${
          showActions ? 'opacity-100' : 'opacity-0'
        } ${isSentByMe ? 'right-2' : 'left-2'}`}
      >
        {/* {formatFullDate(message.createdAt)} */}
      </div>

      {/* Message actions button */}
      <div className="relative">
        {showActions && isSentByMe && (
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`absolute top-0 ${isSentByMe ? '-left-8' : '-right-8'} rounded-full bg-white p-1.5 text-gray-500 shadow-sm transition-all duration-200 hover:text-gray-700`}
          >
            <MoreVertical size={16} />
          </button>
        )}

        {/* Dropdown menu */}
        {dropdownOpen && isSentByMe && (
          <div
            ref={dropdownRef}
            className={`absolute top-8 z-10 ${isSentByMe ? '-left-24' : '-right-24'} w-32 rounded-lg bg-white py-1 shadow-lg`}
          >
            <button
              onClick={handleCopy}
              className="flex w-full items-center px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
            >
              {copySuccess ? (
                <Check size={14} className="mr-2 text-green-500" />
              ) : (
                <Copy size={14} className="mr-2" />
              )}
              {copySuccess ? 'Copied!' : 'Copy'}
            </button>

            {isSentByMe && (
              <button
                onClick={handleDelete}
                className="flex w-full items-center px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100"
              >
                <Trash size={14} className="mr-2" />
                Delete
              </button>
            )}
          </div>
        )}
      </div>

      <div
        className={`max-w-xs rounded-lg px-4 py-2.5 shadow-sm md:max-w-md lg:max-w-lg ${
          isSentByMe
            ? 'mr-2 rounded-tr-none bg-blue-500 text-white'
            : 'ml-8 rounded-tl-none bg-white text-gray-800'
        } ${showActions ? 'shadow-md' : ''}`}
      >
        <p className="whitespace-pre-wrap break-words">{message?.message}</p>

        <div
          className={`mt-1 flex items-center justify-end text-xs ${isSentByMe ? 'text-blue-100' : 'text-gray-500'}`}
        >
          <span>{formatFullDate(message?.createdAt)}</span>

          {isSentByMe && (
            <span className="ml-1.5 flex items-center">
              {message?.isSeen ? (
                <>
                  <svg
                    viewBox="0 0 16 15"
                    width="16"
                    height="15"
                    className="fill-current"
                  >
                    <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z" />
                  </svg>
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 16 15"
                    width="16"
                    height="15"
                    className="fill-current"
                  >
                    <path d="M10.91 3.316l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z" />
                  </svg>
                </>
              )}
            </span>
          )}
        </div>
      </div>
      <div className="relative">
        {showActions && !isSentByMe && (
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`absolute top-0 ${isSentByMe ? '-left-8' : '-right-8'} rounded-full bg-white p-1.5 text-gray-500 shadow-sm transition-all duration-200 hover:text-gray-700`}
          >
            <MoreVertical size={16} />
          </button>
        )}

        {/* Dropdown menu */}
        {dropdownOpen && !isSentByMe && (
          <div
            ref={dropdownRef}
            className={`absolute top-8 z-10 ${isSentByMe ? '-left-24' : '-right-24'} w-32 rounded-lg bg-white py-1 shadow-lg`}
          >
            <button
              onClick={handleCopy}
              className="flex w-full items-center px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
            >
              {copySuccess ? (
                <Check size={14} className="mr-2 text-green-500" />
              ) : (
                <Copy size={14} className="mr-2" />
              )}
              {copySuccess ? 'Copied!' : 'Copy'}
            </button>

            {isSentByMe && (
              <button
                onClick={handleDelete}
                className="flex w-full items-center px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100"
              >
                <Trash size={14} className="mr-2" />
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
