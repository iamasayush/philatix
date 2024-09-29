'use client'

import React from 'react'
import { Search, MapPin, Users, Calendar, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Navbar2 from '@/components/Navbar2'
import Footer2 from '@/components/Footer2'
import Link from 'next/link'

export default function Clubs() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
     <Navbar2/>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-serif font-bold mb-8">Philately Clubs</h1>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input type="text" placeholder="Search clubs..." className="pl-10 pr-4 py-2 w-full rounded-full border-2 border-[#BDC3C7] focus:border-[#E67E22] focus:ring-[#E67E22]" />
              </div>
            </div>
            <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
              Filter by Location
            </Button>
          </div>
        </div>

        {/* Featured Club */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Featured Club</h2>
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src="/placeholder.svg?height=300&width=400&text=Mumbai+Philatelists"
                  alt="Mumbai Philatelists"
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <h3 className="text-xl font-bold mb-2">Mumbai Philatelists</h3>
                <p className="text-gray-600 mb-4">
                  Join Mumbai&apos;s premier stamp collecting community. We organize monthly meetings, exhibitions, and educational workshops for philatelists of all levels.
                </p>
                <div className="flex items-center space-x-4 mb-4">
                  <Badge variant="secondary">
                    <Users className="w-4 h-4 mr-1" />
                    100+ Members
                  </Badge>
                  <Badge variant="secondary">
                    <Calendar className="w-4 h-4 mr-1" />
                    Est. 1975
                  </Badge>
                  <Badge variant="secondary">
                    <MapPin className="w-4 h-4 mr-1" />
                    Mumbai
                  </Badge>
                </div>
                <Link href="/sign-page">
                  <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                    View Club Profile
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </section>

        {/* Club Listings */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Explore Clubs</h2>
          <Link href="/sign-page">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Delhi Stamp Society", location: "Delhi", members: 75, established: 1980 },
                { name: "Bangalore Philatelic Club", location: "Bangalore", members: 60, established: 1992 },
                { name: "Kolkata Collector's Circle", location: "Kolkata", members: 85, established: 1970 },
                { name: "Chennai Stamp Enthusiasts", location: "Chennai", members: 55, established: 1988 },
                { name: "Hyderabad Philately Group", location: "Hyderabad", members: 45, established: 2000 },
                { name: "Pune Stamp Collectors", location: "Pune", members: 40, established: 2005 },
              ].map((club, index) => (
                <ClubCard key={index} {...club} />
              ))}
            </div>
          </Link>
        </section>

        {/* Start a Club */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Start Your Own Club</h2>
          <Card>
            <CardContent className="p-6">
              <p className="mb-4">
                Can&apos;t find a club in your area? Start your own and connect with fellow stamp enthusiasts!
              </p>
              <ol className="list-decimal list-inside space-y-2 mb-4">
                <li>Gather a group of interested collectors</li>
                <li>Choose a name and establish meeting schedules</li>
                <li>Register your club on AUCSTAMP</li>
                <li>Start organizing events and growing your community</li>
              </ol>
              <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                Learn How to Start a Club
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <Footer2/>
    </div>
  )
}

interface ClubCardProps {
  name: string;
  location: string;
  members: number;
  established: number;
}

function ClubCard({ name, location, members, established }: ClubCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-4">
        <Avatar className="w-16 h-16 mb-4">
          <AvatarImage src={`/placeholder.svg?height=64&width=64&text=${encodeURIComponent(name.charAt(0))}`} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h3 className="font-semibold mb-2">{name}</h3>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Users className="w-4 h-4 mr-1" />
          {members} members
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Calendar className="w-4 h-4 mr-1" />
          Established {established}
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-gray-50 flex justify-between items-center">
        <Button variant="ghost" size="sm" className="text-[#E67E22] hover:text-[#D35400]">
          View Profile <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  )
}
