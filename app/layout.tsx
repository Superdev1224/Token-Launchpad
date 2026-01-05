import type React from "react";
import { Rocket } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import MobileMenu from "@/components/mobile-menu";
import { ClusterProvider } from "@/components/cluster/cluster-data-access";
import {
  SolanaProvider,
  WalletButton,
} from "@/components/solana/solana-provider";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Launch Your Coin - Create Solana Tokens Effortlessly",
  description:
    "Launch Tokens on Solana. Effortless and no coding required.",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "32x32",
      },
      {
        url: "/icon.png",
        sizes: "192x192",
      },
    ],
    apple: "/apple-icon.png",
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#121212] bg-gradient-to-b from-[rgba(0,40,40,0.3)] to-transparent">
        <ClusterProvider>
          <SolanaProvider>
            <div className="flex justify-center mt-4">
              <header className="sticky top-0 z-50 w-[80%] border-b border-gray-800 bg_glass backdrop-blur-sm rounded-full">
                <div className="container flex h-16 items-center px-4">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="rounded-full p-2">
                      {/* <Rocket className="h-6 w-6 text-black" /> */}
                      <img src="/logo.png" alt="logo" className="h-9 w-9" />
                    </div>
                  </Link>
                  {/* <nav className="hidden md:flex items-center space-x-6 ml-auto">
                    <Link
                      href="/"
                      // className={`text-sm font-medium ${getLinkClass("/")}`}
                    >
                      Home
                    </Link>
                    <Link
                      href="/create-token"
                      // className={`text-sm font-medium ${getLinkClass("/create-token")}`}
                    >
                      Create Token
                    </Link>
                    <Link
                      href="/"
                      // className={`text-sm font-medium ${getLinkClass("/")}`}
                    >
                      Liquidity Pool
                    </Link>
                    <Link
                      href="/"
                      // className={`text-sm font-medium ${getLinkClass("/")}`}
                    >
                      Manage Liquidity
                    </Link>
                    <Link
                      href="/"
                      // className={`text-sm font-medium ${getLinkClass("/")}`}
                    >
                      Help
                    </Link>
                  </nav> */}
                  <Navbar />
                  <div className="ml-auto hidden md:flex items-center">
                    {/* <Button className="bg-purple-600 hover:bg-purple-700 hidden md:flex">
                      <svg
                        className="mr-2 h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M21 18V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5V6H12C10.9 6 10 6.9 10 8V16C10 17.1 10.9 18 12 18H21ZM12 16H22V8H12V16ZM16 13.5C15.17 13.5 14.5 12.83 14.5 12C14.5 11.17 15.17 10.5 16 10.5C16.83 10.5 17.5 11.17 17.5 12C17.5 12.83 16.83 13.5 16 13.5Z"
                          fill="currentColor"
                        />
                      </svg>
                      Connect Wallet
                    </Button> */}
                    <WalletButton className=" bg-purple-600 hover:bg-purple-700  " />
                    {/* <ClusterUiSelect /> */}
                  </div>
                  <div className="md:hidden ml-auto items-center">

                    <MobileMenu />
                  </div>
                </div>
              </header>
            </div>
            {children}
            {/* Footer */}
            <footer className="bg-[#041114] px-5 py-10 mt-14">
              <div className="flex flex-col gap-y-8 md:gap-10 lg:gap-x-3 xl:gap-0 md:flex-row flex-wrap justify-between w-full lg:w-[80%] mx-auto">
                <div className="mb-8 md:mb-0">
                  <Link href="/" className="flex items-center gap-2 mb-4">
                    <div className="rounded-full p-2">
                      <img src="/logo.png" alt="Logo" className="w-20 h-20" />
                    </div>
                  </Link>
                  <p className="text-gray-400 max-w-xs">
                    Launch Tokens. Effortless and no coding
                    required.
                  </p>
                </div>
                <div>
                  <h3 className="text-cyan-400 font-medium mb-4">
                    Quick Links
                  </h3>
                  <nav className="flex flex-col space-y-2">
                    <Link
                      href="/"
                      className="text-gray-400 hover:text-cyan-400"
                    >
                      Home
                    </Link>
                    <Link
                      href="/create-token"
                      className="text-gray-400 hover:text-cyan-400"
                    >
                      Create Token
                    </Link>
                    <Link
                      href="/manage-token"
                      className="text-gray-400 hover:text-cyan-400"
                    >
                      Manage Token
                    </Link>
                    <Link
                      href="https://raydium.io/liquidity-pools/"
                      className="text-gray-400 hover:text-cyan-400"
                    >
                      Liquidity Pool
                    </Link>
                    {/* <Link
                      href="https://raydium.io/liquidity-pools/"
                      className="text-gray-400 hover:text-cyan-400"
                    >
                      Manage Liquidity
                    </Link> */}
                    <Link
                      href="/help"
                      className="text-gray-400 hover:text-cyan-400"
                    >
                      Help
                    </Link>
                  </nav>
                </div>
              </div>
              <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
                ©2025 Thynk Tech Launch. All Rights Reserved.
              </div>
            </footer>
            <Toaster position="top-right" reverseOrder={false} />
          </SolanaProvider>
        </ClusterProvider>
      </body>
    </html>
  );
}

import "./globals.css";

