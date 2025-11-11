
'use client';

import { PencilLine } from 'lucide-react';
import Link from 'next/link';

export default function ManagerComponent({ manager }) {
  const { username = "", name = "none", email = "", role, avatar, id } = manager;
  
  const firstLetter = name ? name.charAt(0).toUpperCase() :
    username ? username.charAt(0).toUpperCase() : 'M';

  return (
    <div className="flex flex-col sm:flex-row h-fit min-h-[80px] w-full items-start sm:items-center justify-between rounded-lg border border-[#C8C8C8] p-3 sm:p-4 lg:p-4 hover:bg-gray-50 transition-colors gap-4 sm:gap-0 lg:h-[10vh]">
      <div className="flex items-center w-full gap-3 sm:gap-4 sm:w-auto">
        <div className="flex h-[40px] w-[40px] sm:h-[50px] sm:w-[50px] lg:h-[50px] lg:w-[50px] items-center justify-center rounded-full bg-slate-200 text-[#1E3A8A] font-medium shadow-sm flex-shrink-0">
          {avatar ? (
            <img
              src={avatar}
              alt={`${name || username}'s profile`}
              className="object-cover w-full h-full rounded-full"
            />
          ) : (
            <span className="text-base sm:text-lg lg:text-lg">{firstLetter}</span>
          )}
        </div>
        
        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-sm font-medium text-gray-900 truncate sm:text-base lg:text-base">
            {name || username}
          </span>
          {email && (
            <span className="text-xs text-gray-600 truncate sm:text-sm lg:text-sm">
              {email}
            </span>
          )}
          {role && (
            <span className="text-xs text-gray-500 truncate lg:text-xs">
              {role}
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-end w-full gap-3 sm:gap-4 lg:gap-4 sm:w-auto sm:justify-start lg:justify-end">
        <Link
          href={`/admin/createManager/editManager/${id}`}
          className="h-fit cursor-pointer text-[#1b1b1b] flex-shrink-0"
          aria-label="Edit manager"
        >
          <PencilLine
            className="cursor-pointer hover:text-[#1E3A8A] transition-colors"
            width={20}
            height={20}
          />
        </Link>
        
        <Link href={`/admin/createManager/editManager/${id}`}>
          <button className="flex cursor-pointer items-center justify-center rounded-md bg-[#1E3A8A] px-4 sm:px-6 lg:px-6 py-2 text-white hover:bg-blue-800 transition-colors shadow-sm text-sm sm:text-base lg:text-base whitespace-nowrap">
            View
          </button>
        </Link>
      </div>
    </div>
  );
}