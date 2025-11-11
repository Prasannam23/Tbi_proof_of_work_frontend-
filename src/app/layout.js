'use client';
import { useEffect, useState } from 'react';
import localFont from 'next/font/local';
import './globals.css';
import toast, { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';
import store from '@/store/store';
import Check from '@/utils/validateToken';
import AdminWelcomeScreen from '@/components/welcomeScreen/page';

// Load local fonts
const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export default function RootLayout({ children }) {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(true); // Set this based on your authentication logic
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
      const timer = setTimeout(() => {
          setShowWelcome(false);
      }, 3000); // 2.5 seconds

      return () => clearTimeout(timer);
  }, []);
  

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Toaster />
        <Provider store={store}>
          {false ? (
            <div className="flex h-screen w-full items-center justify-center bg-gray-100 text-center">
              <div className="p-6 bg-white shadow-lg rounded-md">
                <h1 className="text-2xl font-semibold text-gray-700">Use a Larger Screen</h1>
                <p className="mt-2 text-gray-500">For the best experience, please open this on a laptop or desktop.</p>
              </div>
            </div>
          ) : (
            <>
              <Check />
              {showWelcome ? (
                <AdminWelcomeScreen/>
              ) : (
                children
              )}
            </>
          )}
        </Provider>
      </body>
    </html>
  );
}