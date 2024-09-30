'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Search, Gavel, Clock, Calendar, DollarSign, CreditCard, UserPlus, Bell } from 'lucide-react'
import Footer from '@/components/Footer'
import Navbar4 from '@/components/Navbar4'

export default function StampAuctionsPage() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      <Navbar4 />

      {/* Hero Section */}
      <section className="bg-[#3498DB] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Stamp Auctions</h1>
          <p className="text-xl mb-8">Bid on rare and valuable stamps from around the world</p>
          <div className="flex flex-wrap gap-4">
            <Input 
              type="text" 
              placeholder="Search auctions..." 
              className="flex-grow max-w-md bg-white text-black"
            />
            <Button className="bg-[#E67E22] hover:bg-[#D35400]">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="live" className="space-y-4">
            <TabsList>
              <TabsTrigger value="live">Live Auctions</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming Auctions</TabsTrigger>
              <TabsTrigger value="closed">Closed Auctions</TabsTrigger>
            </TabsList>
            <TabsContent value="live">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <img 
                      src={`/placeholder.svg?height=200&width=300&text=Auction+${i+1}`} 
                      alt={`Auction ${i+1}`} 
                      className="w-full h-48 object-cover"
                    />
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold">Rare Indian Definitive Set</h3>
                        <Badge variant="secondary">Live</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Ending in: 2h 15m</p>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-bold text-[#E67E22]">Current Bid: ₹15,000</span>
                        <span className="text-sm text-gray-600">10 bids</span>
                      </div>
                      <Button className="w-full">
                        <Gavel className="mr-2 h-4 w-4" /> Place Bid
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="upcoming">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Auction</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>Starting Price</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...Array(5)].map((_, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">Vintage British Colonial Collection</TableCell>
                      <TableCell>{new Date(Date.now() + 86400000 * (i + 1)).toLocaleDateString()}</TableCell>
                      <TableCell>₹10,000</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Bell className="mr-2 h-4 w-4" /> Set Reminder
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="closed">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Auction</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Winning Bid</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...Array(5)].map((_, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">Rare Penny Black Stamp</TableCell>
                      <TableCell>{new Date(Date.now() - 86400000 * (i + 1)).toLocaleDateString()}</TableCell>
                      <TableCell>₹75,000</TableCell>
                      <TableCell>
                        <Badge variant="outline">Closed</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Featured Auction */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">Featured Auction</h2>
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src="/placeholder.svg?height=400&width=600&text=Featured+Auction" 
                  alt="Featured Auction" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 md:w-1/2">
                <h3 className="text-2xl font-bold mb-2">Maharaja&apos;s Royal Collection</h3>
                <p className="text-gray-600 mb-4">A rare opportunity to own a piece of Indian royalty. This collection features stamps from the personal collection of the Maharaja of Baroda.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 text-gray-500" />
                    <span>Auction ends in: 3 days 5 hours</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="mr-2 h-4 w-4 text-gray-500" />
                    <span>Current bid: ₹1,50,000</span>
                  </div>
                  <div className="flex items-center">
                    <Gavel className="mr-2 h-4 w-4 text-gray-500" />
                    <span>23 bids</span>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button className="flex-grow">Place Bid</Button>
                  <Button variant="outline">View Details</Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* How Auctions Work */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">How Our Auctions Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Register to Bid", content: "Create an account and verify your identity to participate in auctions.", icon: UserPlus },
              { title: "Place Your Bids", content: "Set your maximum bid and let our system bid incrementally on your behalf.", icon: Gavel },
              { title: "Win and Pay", content: "If you win, you'll be notified immediately. Pay securely through our platform.", icon: CreditCard }
            ].map((step, i) => (
              <Card key={i}>
                <CardContent className="p-6 text-center">
                  <step.icon className="h-12 w-12 mx-auto mb-4 text-[#3498DB]" />
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Auction Calendar */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">Upcoming Auction Calendar</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { date: "2024-05-15", event: "Rare Stamps of the British Empire", category: "International" },
                { date: "2024-05-22", event: "Indian Freedom Struggle Commemoratives", category: "Thematic" },
                { date: "2024-06-01", event: "Vintage Postcards and Covers", category: "Postal History" },
                { date: "2024-06-10", event: "Modern Errors and Varieties", category: "Specialized" }
              ].map((auction, i) => (
                <TableRow key={i}>
                  <TableCell>{new Date(auction.date).toLocaleDateString()}</TableCell>
                  <TableCell className="font-medium">{auction.event}</TableCell>
                  <TableCell>{auction.category}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      <Calendar className="mr-2 h-4 w-4" /> Add to Calendar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Auction Tips */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">Auction Tips for Success</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Research Thoroughly", content: "Study the items you're interested in before the auction starts." },
              { title: "Set a Budget", content: "Decide on your maximum bid beforehand and stick to it." },
              { title: "Watch the Clock", content: "Be aware of when auctions are closing to avoid missing out." },
              { title: "Understand Terms", content: "Read the auction terms and conditions carefully." },
              { title: "Ask Questions", content: "Don't hesitate to ask for additional information or images." },
              { title: "Consider Shipping", content: "Factor in shipping costs when planning your bids." }
            ].map((tip, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
