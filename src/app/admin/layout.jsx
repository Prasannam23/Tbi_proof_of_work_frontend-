'use client';
import { usePathname } from 'next/navigation';

import { Sidebar } from '@/components/Sidebar';
import { Nav } from '@/components/Navbar';
import { SheetDemo } from '@/components/Sidebar/mobilescreen/sidebarSheet';
import { StatsBar } from '@/components/Statsbar';
import toast, { Toaster } from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { initSocket } from '@/store/webSocketAction/webSocketAction';
import { FetchChatUser } from '@/store/Action/chatAction';
import { socket } from '@/store/webSocketAction/webSocketAction';
import AdminWelcomeScreen from '@/components/welcomeScreen/page';

export default function Layout({ children }) {
  const { chatToken, flagSocketConnection, loading } = useSelector(
    state => state.chatReducer,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (chatToken) {
      dispatch(initSocket(chatToken));
    } else if (!chatToken) {
      dispatch(FetchChatUser());
    }
  }, [chatToken]);
  useEffect(() => {
    if (chatToken && !flagSocketConnection) {
      const timer = setTimeout(() => {
        if (!flagSocketConnection) {
          dispatch(initSocket(chatToken));
        }
      }, 4000);
    }
  }, [flagSocketConnection]);

  return (
    <div className="flex h-full w-full flex-row bg-[#FDFDFD] text-[#1b1b1b]">
      {false && <AdminWelcomeScreen />}
      <div className="no-scrollbar mx-[.5%] hidden h-screen w-[20%] overflow-y-auto rounded-md shadow-xl [box-shadow:4px_0_6px_rgba(0,0,0,0.1)] lg:fixed lg:block">
        <Sidebar />
      </div>

      <div className="flex w-full flex-col overflow-hidden lg:ml-[21%] lg:w-[80%]">
        <div className="fixed z-20 flex w-full items-center justify-start bg-white lg:w-[81%]">
          <div className="mb-[12px] mt-0 lg:mb-8 lg:hidden">
            <SheetDemo />
          </div>
          <Nav />
        </div>

        <div className="no-scrollbar  mt-[12vh] flex max-h-[88vh] w-full flex-col justify-start bg-[#FDFDFD]">
          <div className="no-scrollbar flex-1 overflow-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}
