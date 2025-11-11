'use client';
import { Trash2 } from 'lucide-react';
export default function Manager({
  profile,
  name,
  role,
  buttonText,
  onClickMethod,
  buttonImg = true,
}) {
  return (
    <div className="flex  min-h-[100px]  w-full flex-col items-start justify-between rounded-lg border border-[#C8C8C8] py-4 sm:h-[10vh] sm:flex-row sm:py-0">
      {/* Profile */}
      <div className="flex h-full items-center justify-start gap-4 px-3 sm:w-[40%]">
        <div className="flex h-[45px] w-[45px] items-center justify-center rounded-full bg-slate-200">
          {profile ? (
            <img
              src={profile}
              alt={`${name}'s profile`}
              className="h-full w-full rounded-full"
            />
          ) : (
            <span>A</span>
          )}
        </div>
        <div className="flex flex-col">
          <span>{name}</span>
          <span>Role: {role}</span>
        </div>
      </div>
      {/* Button */}
      <div className="ml-3 mt-4 flex h-full items-center justify-center sm:ml-0 sm:mt-0 sm:w-[25%]">
        <button
          onClick={onClickMethod}
          className="flex cursor-pointer items-center justify-center gap-3 rounded-lg border border-[#C8C8C8] px-5 py-2 text-[#1E3A8A] shadow-md hover:bg-[#1E3A8A] hover:text-white"
        >
          {/* {ButtonIcon && <ButtonIcon className="w-6 h-6" />} */}
          {buttonImg && <Trash2 />}
          <span>{buttonText}</span>
        </button>
      </div>
    </div>
  );
}
