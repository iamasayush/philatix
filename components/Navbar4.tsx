'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link'; // Adjust this import based on your routing setup
import { User, ChevronDown, Bell } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'; // Make sure to import the required components

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link href="/mainpage">
              <h1 className="text-2xl font-serif font-bold text-[#34495E]">AUCSTAMP</h1>
            </Link>

            {/* Navigation Links with Dropdowns */}
            <div className="hidden md:flex space-x-7">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="text-sm font-medium hover:text-[#E67E22] flex items-center">
                    Virtual Exhibitions
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/virtual_exhibition">Current Exhibitions</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/upcoming_exhibitions">Upcoming Exhibitions</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/past_exhibitions">Past Exhibitions</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="text-sm font-medium hover:text-[#E67E22] flex items-center">
                    Offline Events
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/offline">Workshops</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/offline_conferences">Conferences</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/offline_meetups">Meetups</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="text-sm font-medium hover:text-[#E67E22] flex items-center">
                    Authentication
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/authentication">Verify Stamps</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/authentication_guidelines">Guidelines</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/clubs" className="text-sm font-medium hover:text-[#E67E22]">
                Clubs
              </Link>

              <Link href="/student_ambassador" className="text-sm font-medium hover:text-[#E67E22]">
                Student Ambassadors
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="text-sm font-medium hover:text-[#E67E22] flex items-center">
                    Forum
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/forum">General Discussions</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/technical_forum">Technical Forum</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/leaderboard" className="text-sm font-medium hover:text-[#E67E22]">
                Leaderboard
              </Link>
              <Link href="/trade" className="text-sm font-medium hover:text-[#E67E22]">
                Trade
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="text-sm font-medium hover:text-[#E67E22] flex items-center">
                    Region
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                </DropdownMenuTrigger>
                {/* Apply scrolling to the Region Dropdown */}
                <DropdownMenuContent className="w-56 max-h-48 overflow-y-auto">
                  <DropdownMenuItem asChild>
                    <Link href="/andhra-pradesh-circle">Andhra Pradesh Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/assam-circle">Assam Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/bihar-circle">Bihar Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/chhattisgarh-circle">Chhattisgarh Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/delhi-circle">Delhi Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/gujarat-circle">Gujarat Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/haryana-circle">Haryana Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/himachal-pradesh-circle">Himachal Pradesh Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/jammu-kashmir-circle">Jammu & Kashmir Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/jharkhand-circle">Jharkhand Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/karnataka-circle">Karnataka Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/kerala-circle">Kerala Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/madhya-pradesh-circle">Madhya Pradesh Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/maharashtra-circle">Maharashtra Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/north-east-circle">North-East Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/odisha-circle">Odisha Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/punjab-circle">Punjab Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/rajasthan-circle">Rajasthan Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/tamil-nadu-circle">Tamil Nadu Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/telangana-circle">Telangana Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/uttarakhand-circle">Uttarakhand Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/uttar-pradesh-circle">Uttar Pradesh Circle</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/west-bengal-circle">West Bengal Circle</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Sign In / Sign Up and Notification Buttons */}
          <div className="flex items-center space-x-4">
            {/* Notification Popover */}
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

            {/* Profile Popover */}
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
