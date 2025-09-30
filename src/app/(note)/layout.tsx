
// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Helo Anjay", 
//   description: "Anajy",
// };

import Sidebar from "@/component/layout/Sidebar";
import NavNote from "@/component/layout/NavNote";

export default function NoteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {



  return (
    <html lang="en">
      <body className="bg-blue-50">
        <div className="flex gap-5 "> 
            <Sidebar/>
            <div className="w-full flex flex-col">
              <NavNote/>
              {children}
            </div>
        </div>
      </body>
    </html>
  );
}
