"use client"

import "./globals.css"

// import type { Metadata } from "next";
import { usePathname } from "next/navigation";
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

import Navbar from "@/component/layout/Navbar";
// import Sidebar from "@/component/layout/Sidebar";
// import NavNote from "@/component/layout/NavNote";

const disableNav = ["/add", "/home", "/login", "/register"]
// const disableSideBar = ["", "/about", "/contanct"]
// const disableNavNote = ["", "/about", "/contanct"]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const pathname = usePathname()


  return (
    <html lang="en">
      <body className="bg-blue-50">
        {!disableNav.includes(pathname) || pathname.startsWith("/detail/") && <Navbar/>}
         
         {/* <div className="flex gap-5 "> 
            {!disableSideBar.includes(pathname) || pathname.startsWith("/detail/") && <Sidebar/>}
            <div className="w-full flex flex-col">
                {!disableNavNote.includes(pathname) || pathname.startsWith("/detail/") && <NavNote/>}
            </div>
         </div> */}
        
        {children}
      </body>
    </html>
  );
}
