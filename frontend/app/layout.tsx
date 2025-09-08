'use client'

import "./globals.css";
import dynamic from 'next/dynamic';

const Connect = dynamic(
  () => import('@stacks/connect-react').then(mod => mod.Connect),
  { ssr: false }
);

export const metadata = {
  title: "StacksSIP",
  description: "Decentralized Systematic Investment Plans on Stacks Testnet",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <Connect
          authOptions={{
            appDetails: {
              name: 'StacksSIP',
              icon: '/icon.png',
            },
            userSession,
            onFinish: () => {
              window.location.reload();
            },
          }}
        >
          {children}
        </Connect>
      </body>
    </html>
  );
}
