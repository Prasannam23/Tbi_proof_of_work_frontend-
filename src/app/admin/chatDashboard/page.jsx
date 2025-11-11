import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Spinner from '@/components/component/spinner';
import AdminWelcomeScreen from '@/components/welcomeScreen/page';
import ChatLoadingScreen from '@/components/welcomeScreen/chatLoading';

const ChatClientPage = dynamic(() => import('./ChatPageClient'), {
  ssr: false,
});

export default function ChatDashboard() {
  return (
    <Suspense fallback={<ChatLoadingScreen />}>
      <ChatClientPage />
    </Suspense>
  );
}
