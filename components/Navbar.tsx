'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link'; // Adjust this import based on your routing setup
import { Bell, User } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link href="/mainpage">
              <h1 className="text-2xl font-serif font-bold text-[#34495E]">AUCSTAMP</h1>
            </Link>

            <div className="hidden md:flex space-x-7 items-center">
              <Link href="/mainpage" className="text-sm font-medium hover:text-[#E67E22]">Home</Link>
              <Link href="/virtual_exhibition" className="text-sm font-medium hover:text-[#E67E22]">Virtual Exhibitions</Link>
              <Link href="/offline" className="text-sm font-medium hover:text-[#E67E22]">Offline Events</Link>
              <Link href="/authentication" className="text-sm font-medium hover:text-[#E67E22]">Authentication</Link>
              <Link href="/clubs" className="text-sm font-medium hover:text-[#E67E22]">Clubs</Link>
              <Link href="/student_ambassador" className="text-sm font-medium hover:text-[#E67E22]">Student Ambassadors</Link>
              <Link href="/forum" className="text-sm font-medium hover:text-[#E67E22]">Forum</Link>
              <Link href="/trade" className="text-sm font-medium hover:text-[#E67E22]">Trade</Link>
              <Link href="/leaderboard" className="text-sm font-medium hover:text-[#E67E22]">Leaderboard</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Notifications</h4>
                    <p className="text-sm text-muted-foreground">You have 3 unread notifications.</p>
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <p className="text-sm">New virtual exhibition starting tomorrow!</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <p className="text-sm">Your stamp authentication is complete.</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <p className="text-sm">New forum post in &quot;Rare Indian Stamps&quot;.</p>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Profile</h4>
                    <p className="text-sm text-muted-foreground">Manage your account</p>
                  </div>
                  <div className="grid gap-2">
                    <Link href="/profile" className="text-sm hover:text-[#E67E22]">View Profile</Link>
                    <Link href="/settings" className="text-sm hover:text-[#E67E22]">Settings</Link>
                    <Link href="/" className="text-sm hover:text-[#E67E22]">Logout</Link>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
