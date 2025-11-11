'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { X, Bell } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useSelector } from 'react-redux';

export function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const scrollAreaRef = useRef(null);
  const { newMessage } = useSelector((state) => state.chatReducer)


  useEffect(() => {
    if (newMessage?.id) {
      setNotifications((prevNotifications) => [...prevNotifications, newMessage]);
      setUnreadCount((prevUnreadCount) => prevUnreadCount + 1);
    }

  }, [newMessage]);


  useEffect(() => {
    if (scrollAreaRef.current && open) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [notifications, open]);

  useEffect(() => {
    if (open && unreadCount > 0) {
      setNotifications(prev =>
        prev.map(notification => ({ ...notification, isSeen: true }))
      );
      setUnreadCount(0);
    }
  }, [open, unreadCount]);

  // Remove a notification
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Bell className="h-[24px] w-[22px] cursor-pointer hover:text-blue-700" />
          {unreadCount > 0 && (
            <div className="absolute flex items-center justify-center w-5 h-5 text-xs text-white bg-red-500 rounded-full -right-1 -top-1">
              {unreadCount}
            </div>
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0 sm:w-[400px]">
        <div className="flex items-center justify-between p-3 border-b">
          <h3 className="text-xl font-medium">Notifications</h3>
          <X className="cursor-pointer" onClick={() => setOpen(false)} />
        </div>

        <div
          ref={scrollAreaRef}
          className="max-h-[300px] overflow-y-auto p-2"
        >
          {notifications.length === 0 ? (
            <div className="py-6 text-center text-gray-500">
              No notifications
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`mb-3 rounded-lg p-3 ${notification.isSeen ? 'bg-gray-100' : 'bg-blue-50'}`}
              >
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">
                    From user #{notification.senderId}
                  </span>
                  <X
                    className="w-4 h-4 text-gray-500 cursor-pointer hover:text-red-500"
                    onClick={() => removeNotification(notification.id)}
                  />
                </div>
                <div className="mt-1 text-sm">{notification.message}</div>
                <div className="flex items-center justify-between mt-2">
                  <Link
                    href={`/messages/${notification.senderId}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View conversation
                  </Link>
                  <span className="text-xs text-gray-500">
                    {formatDate(notification.createdAt)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}