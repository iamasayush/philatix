'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link'; // Adjust this import based on your routing setup
import { User, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link href="/">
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
                    <Link href="/virtual_exhibition1">Current Exhibitions</Link>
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
                    <Link href="/offline1">Workshops</Link>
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
                    <Link href="/authentication1">Verify Stamps</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/authentication_guidelines">Guidelines</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/clubs1" className="text-sm font-medium hover:text-[#E67E22]">
                Clubs
              </Link>

              <Link href="/student_ambassador1" className="text-sm font-medium hover:text-[#E67E22]">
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
                    <Link href="/forum1">General Discussions</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/technical_forum">Technical Forum</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/leaderboard1" className="text-sm font-medium hover:text-[#E67E22]">
                Leaderboard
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

          {/* Sign In / Sign Up Button */}
          <div className="flex items-center space-x-4">
            <Link href="/sign-page">
              <Button variant="outline" className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                <User className="h-4 w-4" />
                <span>Sign In / Sign Up</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
