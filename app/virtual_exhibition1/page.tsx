'use client'

import React from 'react'
import { Calendar, Search/* , ChevronRight */, Eye, Users } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Footer2 from '@/components/Footer2'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar3 from '@/components/Navbar3'


export default function VirtualExhibitionsComponent() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar3/>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-serif font-bold mb-8">Virtual Exhibitions</h1>

        {/* Search and Filter */}
        {/*         <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input type="text" placeholder="Search exhibitions..." className="pl-10 pr-4 py-2 w-full rounded-full border-2 border-[#BDC3C7] focus:border-[#E67E22] focus:ring-[#E67E22]" />
              </div>
              </div>
       <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
              Filter
            </Button> 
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
           
          </div>
        </div> */}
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
                <SelectItem value="offline_events">Offline event</SelectItem>
                <SelectItem value="virtual_event">Virtual events</SelectItem>
                <SelectItem value="national_events">National events</SelectItem>
                <SelectItem value="international_events">International events</SelectItem>
                <SelectItem value="meetup">Meetups</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Featured Exhibition */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Featured Exhibition</h2>
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src="/featured_exhibition.png?height=300&width=400&text=Featured+Exhibition"
                  alt="Featured Exhibition"
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-6">
                <h3 className="text-xl font-bold mb-2">Treasures of Indian Philately</h3>
                <p className="text-gray-600 mb-4">
                  Explore the rich history of Indian stamps, from the first stamp issued in 1854 to modern-day rarities. This exhibition showcases over 200 unique pieces, including the famous &apos;Scinde Dawk&apos; and the elusive &apos;Inverted Head&apos; error stamp.
                </p>
                <div className="flex items-center space-x-4 mb-4">
                  <Badge variant="secondary">
                    <Calendar className="w-4 h-4 mr-1" />
                    April 1 - July 31, 2024
                  </Badge>
                  <Badge variant="secondary">
                    <Users className="w-4 h-4 mr-1" />
                    10,000+ visitors
                  </Badge>
                </div>
                <Link href="/sign-page">
                  <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                    Enter Exhibition
                  </Button>
                </Link>

                <Button className='px-5'
                  onClick={() => {
                    toast({
                      title: "Scheduled: National Philatelic Exhibition 2024",
                      description: "April 1 - July 31, 2024"
                    })
                  }}
                >
                  Schedule
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Tabs */}
        <Tabs defaultValue="current" className="mb-8">
          <TabsList>
            <TabsTrigger value="current">Current Exhibitions</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming Exhibitions</TabsTrigger>
            <TabsTrigger value="past">Past Exhibitions</TabsTrigger>
          </TabsList>
          <TabsContent value="current">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <ExhibitionCard
                  key={i}
                  title={`Indian Classical Art on Stamps ${i}`}
                  date="May 1 - June 30, 2024"
                  curator="Dr. Amita Sharma"
                  visitors={1500 + i * 100}
                  
                />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="upcoming">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {["State Exibition","National Exbition","International Exibtion" ].map((i) => (
                <ExhibitionCard
                  key={i}
                  title={`${i}`}
                  date="July 15 - August 31, 2024"
                  curator="Prof. Rajesh Kumar"
                  visitors={0}
                  isUpcoming={true}
                />

              ))}
            </div>
          </TabsContent>
          <TabsContent value="past">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <ExhibitionCard
                  key={i}
                  title={`Past: Mahatma Gandhi Centenary ${i}`}
                  date="October 2 - December 31, 2023"
                  curator="Dr. Priya Patel"
                  visitors={5000 + i * 500}
                  isPast={true}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* How to Participate */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">How to Participate</h2>
          <Card>
            <CardContent className="p-6">
              <ol className="list-decimal list-inside space-y-4">
                <li>Register or log in to your AUCSTAMP account</li>
                <li>Browse the list of current and upcoming virtual exhibitions</li>
                <li>Click on an exhibition to view details and enter the virtual space</li>
                <li>Explore exhibits, leave comments, and interact with other philatelists</li>
                <li>Submit your own collection for future exhibitions through our curation process</li>
              </ol>
            </CardContent>
            <CardFooter className="bg-[#ECF0F1] p-6">
              <p className="text-sm text-gray-600">
                Want to showcase your collection? <a href="#" className="text-[#E67E22] hover:underline">Learn more about submitting your exhibits</a>
              </p>
            </CardFooter>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <Footer2 />
    </div>
  )
}

// Define the props interface for ExhibitionCard
interface ExhibitionCardProps {
  title: string;
  date: string;
  curator: string;
  visitors: number;
  isUpcoming?: boolean;
  isPast?: boolean;
}

function ExhibitionCard({ title, date, curator, visitors, isUpcoming = false, isPast = false }: ExhibitionCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={`/Indian Classical Art on Stamps.jpeg?height=200&width=300&text=${encodeURIComponent(title)}`}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-4">
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-2">Curated by {curator}</p>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {date}
          </span>
          <span className="flex items-center">
            <Eye className="w-4 h-4 mr-1" />
            {isUpcoming ? 'Coming Soon' : `${visitors} visitors`}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-gray-50 flex justify-between items-center">
        <Badge variant={isUpcoming ? "secondary" : isPast ? "outline" : "default"}>
          {isUpcoming ? "Upcoming" : isPast ? "Past" : "Current"}
        </Badge>
    
          <Button variant="ghost" size="sm" className="text-[#E67E22] hover:text-[#D35400]">
            {isUpcoming ?
              <Button className='px-5'
                onClick={() => {
                  toast({
                    title: "Scheduled:" +`${title}`,
                    description: "April 1 - July 31, 2024"
                  })
                }}
              >
                Remind me
              </Button>
             : 
              isPast ?
              <Link href="/sign-page">
              View Archive
              </Link>
              :
              <Link href="#">
              Enter
              </Link>
              } 
          </Button>
      
      </CardFooter>
    </Card>
  )
}
