import React from 'react';
import { ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';

export const Profile = ({ imageurl, name }) => {
  const path = usePathname();

  return (
    <div
      className={`flex h-full w-full cursor-pointer items-center justify-evenly rounded-lg px-2 py-2 transition-all duration-200 hover:bg-[#1E3A8A] hover:text-white sm:justify-start sm:px-3 sm:drop-shadow-lg ${
        path === '/admin/profile' ? 'bg-[#1E3A8A] text-white' : 'bg-white'
      }`}
    >
      {/* Profile Image - Always visible */}
      <img
        src={imageurl}
        alt="Profile"
        className="h-8 w-8 flex-shrink-0 rounded-full object-cover sm:h-9 sm:w-9"
      />

      {/* Name - Hidden on mobile, visible on desktop */}
      <div className="hidden sm:ml-2 sm:flex sm:flex-1 sm:items-center sm:justify-evenly">
        <span className="truncate pr-2 text-sm font-medium lg:text-base">
          {name}
        </span>
        <ChevronDown className="h-4 w-4 flex-shrink-0" />
      </div>
    </div>
  );
};

export default Profile;
