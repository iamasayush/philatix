'use client'

import React from 'react'
import { Search, MapPin, Calendar, Users, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Navbar4 from '@/components/Navbar4'

export default function OfflineEvents() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar4/>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-serif font-bold mb-8">Offline Events</h1>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input type="text" placeholder="Search events..." className="pl-10 pr-4 py-2 w-full rounded-full border-2 border-[#BDC3C7] focus:border-[#E67E22] focus:ring-[#E67E22]" />
              </div>
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="exhibition">Exhibitions</SelectItem>
                <SelectItem value="auction">Auctions</SelectItem>
                <SelectItem value="workshop">Workshops</SelectItem>
                <SelectItem value="meetup">Meetups</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="mumbai">Mumbai</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="bangalore">Bangalore</SelectItem>
                <SelectItem value="kolkata">Kolkata</SelectItem>
                <SelectItem value="chennai">Chennai</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Featured Event */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Featured Event</h2>
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src="/placeholder.svg?height=300&width=400&text=National+Philatelic+Exhibition"
                  alt="National Philatelic Exhibition"
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <h3 className="text-xl font-bold mb-2">National Philatelic Exhibition 2024</h3>
                <p className="text-gray-600 mb-4">
                  Join us for India&apos;s largest stamp exhibition featuring rare collections, expert talks, and networking opportunities for philatelists from across the country.
                </p>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <Badge variant="secondary">
                    <Calendar className="w-4 h-4 mr-1" />
                    15-17 September, 2024
                  </Badge>
                  <Badge variant="secondary">
                    <MapPin className="w-4 h-4 mr-1" />
                    Pragati Maidan, New Delhi
                  </Badge>
                  <Badge variant="secondary">
                    <Users className="w-4 h-4 mr-1" />
                    Expected 5000+ Attendees
                  </Badge>
                </div>
                <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                  Register Now
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Upcoming Events */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[ 
              { 
                name: "Mumbai Stamp Auction", 
                type: "Auction",
                date: "July 5, 2024",
                location: "Mumbai",
                attendees: 200
              },
              { 
                name: "Philately Workshop for Beginners", 
                type: "Workshop",
                date: "August 12, 2024",
                location: "Bangalore",
                attendees: 50
              },
              { 
                name: "Rare Indian States Stamps Exhibition", 
                type: "Exhibition",
                date: "September 3-5, 2024",
                location: "Kolkata",
                attendees: 1000
              },
              { 
                name: "Chennai Philatelists Meetup", 
                type: "Meetup",
                date: "October 20, 2024",
                location: "Chennai",
                attendees: 75
              },
              { 
                name: "Thematic Philately Showcase", 
                type: "Exhibition",
                date: "November 8-10, 2024",
                location: "Hyderabad",
                attendees: 500
              },
              { 
                name: "Postal History Seminar", 
                type: "Workshop",
                date: "December 15, 2024",
                location: "Delhi",
                attendees: 100
              }
            ].map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </section>

        {/* Host an Event */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Host Your Own Event</h2>
          <Card>
            <CardContent className="p-6">
              <p className="mb-4">
                Are you a philately club or organization looking to host an event? AUCSTAMP can help you reach a wider audience and manage your event effectively.
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Reach thousands of stamp enthusiasts</li>
                <li>Easy-to-use event management tools</li>
                <li>Promotion through our platform and newsletter</li>
                <li>Support for ticket sales and registrations</li>
              </ul>
              <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                Learn About Hosting Events
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <Footer/>
    </div>
  )
}

interface EventCardProps {
  name: string;
  type: string;
  date: string;
  location: string;
  attendees: number;
}

function EventCard({ name, type, date, location, attendees }: EventCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-4">
          <Badge variant="outline" className="text-[#E67E22] border-[#E67E22]">
            {type}
          </Badge>
          <Avatar className="w-10 h-10">
            <AvatarImage src={`/placeholder.svg?height=40&width=40&text=${encodeURIComponent(type.charAt(0))}`} alt={type} />
            <AvatarFallback>{type.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
        <h3 className="font-semibold mb-2">{name}</h3>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Calendar className="w-4 h-4 mr-1" />
          {date}
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Users className="w-4 h-4 mr-1" />
          {attendees} expected attendees
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-gray-50 flex justify-between items-center">
        <Button variant="ghost" size="sm" className="text-[#E67E22] hover:text-[#D35400]">
          Learn More <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  )
}
