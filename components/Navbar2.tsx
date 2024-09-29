'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link'; // Adjust this import based on your routing setup
import { User } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link href="/">
              <h1 className="text-2xl font-serif font-bold text-[#34495E]">AUCSTAMP</h1>
            </Link>

            <div className="hidden md:flex space-x-7">
              <Link href="/virtual_exhibition1" className="text-sm font-medium hover:text-[#E67E22]">Virtual Exhibitions</Link>
              <Link href="/offline1" className="text-sm font-medium hover:text-[#E67E22]">Offline Events</Link>
              <Link href="/authentication1" className="text-sm font-medium hover:text-[#E67E22]">Authentication</Link>
              <Link href="/clubs1" className="text-sm font-medium hover:text-[#E67E22]">Clubs</Link>
              <Link href="/student_ambassador1" className="text-sm font-medium hover:text-[#E67E22]">Student Ambassadors</Link>
              <Link href="/forum1" className="text-sm font-medium hover:text-[#E67E22]">Forum</Link>
              <Link href="/leaderboard1" className="text-sm font-medium hover:text-[#E67E22]">Leaderboard</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/sign-page">
              <Button variant="outline" className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                <User className="h-4 w-4" />
                <span>Sign In &quot;/&quot; Sign Up</span> {/* Escaping the forward slashes */}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
