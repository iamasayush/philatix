'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

import { Calendar, File, Search, Upload, Users } from 'lucide-react'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import Navbar from '@/components/Navbar4'


export default function Homepage() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar/>

      {/* Hero Section with Background Video */}
      <section className="relative h-[500px] overflow-hidden">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/Z0JTYchj9DM?autoplay=1&loop=1&playlist=Z0JTYchj9DMsamayran"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Discover the World of Stamps</h2>
            <p className="text-xl mb-8">Join India&apos;s largest philately community</p>
            <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">Explore Now</Button>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input type="text" placeholder="Search stamps, exhibitions, clubs..." className="pl-10 pr-4 py-2 w-full rounded-full border-2 border-[#BDC3C7] focus:border-[#E67E22] focus:ring-[#E67E22]" />
            </div>
          </div>
        </div>
      </section>


      {/* Know your Stamp */}
      <section className="py-8 bg-[#ECF0F1]">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">
            Know your Stamp
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Valuation</h4>
                <div className="flex items-center space-x-4">
                  <div>
                    <Popover>
                      <PopoverTrigger asChild>
                      <div className="relative group inline-block rounded-lg animate-shadow-animation">
          <Button className="flex items-center gap-2 bg-white text-black rounded-lg transition-all duration-200 group-hover:bg-opacity-90  hover:bg-gray-100 hover:text-[#E67E22]">
            <File name="user-plus" className="h-5 w-5" />
            Start File valuation 
          </Button>
          <style jsx>{`
            @keyframes shadow-animation {
              0% {
                box-shadow: 0 4px 15px 0 rgba(255, 105, 180, 0.5); /* Pink */
              }
              25% {
                box-shadow: 0 4px 15px 0 rgba(147, 112, 219, 0.5); /* Purple */
              }
              50% {
                box-shadow: 0 4px 15px 0 rgba(255, 215, 0, 0.5); /* Yellow */
              }
              75% {
                box-shadow: 0 4px 15px 0 rgba(0, 191, 255, 0.5); /* Light Blue */
              }
              100% {
                box-shadow: 0 4px 15px 0 rgba(255, 105, 180, 0.5); /* Pink */
              }
            }
            .animate-shadow-animation {
              animation: shadow-animation 4s ease-in-out infinite;
            }
          `}</style>
        </div>
                      </PopoverTrigger>
                      <PopoverContent>
                        <div className="p-4">
                          <h3 className="font-semibold">Upgrade to Pro</h3>
                          <p className="text-sm mt-1">
                            Additional resources. Security and collaboration features.
                          </p>
                          <Button variant="link" className="flex items-center gap-2 bg-white text-black hover:bg-gray-100 hover:text-[#E67E22] shadow-md">
                            Learn More
                          </Button>
                        </div>
                      </PopoverContent>
                    </Popover>

                    {/*      {/* <h5 className="font-bold"></h5> }
                    <p className="text-sm text-gray-600"></p>
                    <Link href="/mumbai-club">
                    <Button variant="outline" className="mt-2 ">One click Valuation</Button>
                    </Link> */}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Authentication</h4>
                <Popover>
                  <PopoverTrigger asChild>
                  <div className="relative group inline-block rounded-lg animate-shadow-animation">
          <Button className="flex items-center gap-2 bg-white text-black rounded-lg transition-all duration-200 group-hover:bg-opacity-90  hover:bg-gray-100 hover:text-[#E67E22]">
            <File name="user-plus" className="h-5 w-5" />
            Start File valuation 
          </Button>
          <style jsx>{`
            @keyframes shadow-animation {
              0% {
                box-shadow: 0 4px 15px 0 rgba(255, 105, 180, 0.5); /* Pink */
              }
              25% {
                box-shadow: 0 4px 15px 0 rgba(147, 112, 219, 0.5); /* Purple */
              }
              50% {
                box-shadow: 0 4px 15px 0 rgba(255, 215, 0, 0.5); /* Yellow */
              }
              75% {
                box-shadow: 0 4px 15px 0 rgba(0, 191, 255, 0.5); /* Light Blue */
              }
              100% {
                box-shadow: 0 4px 15px 0 rgba(255, 105, 180, 0.5); /* Pink */
              }
            }
            .animate-shadow-animation {
              animation: shadow-animation 4s ease-in-out infinite;
            }
          `}</style>
        </div>
                  </PopoverTrigger>
                  <PopoverContent>
                    <div className="p-4">
                      <h3 className="font-semibold">Upgrade to Pro</h3>
                      <p className="text-sm mt-1">
                        Additional resources. Security and collaboration features.
                      </p>
                      <Button variant="link" className="flex items-center gap-2 bg-white text-black hover:bg-gray-100 hover:text-[#E67E22] shadow-md">
                        Learn More
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>

       {/*          <p className="text-sm text-gray-600">&quot;Being part of this community has expanded my knowledge and passion for philately!&quot;</p>
                <p className="mt-2 text-gray-500">- Anjali S.</p> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


      {/* New Section: Stamp of the Month */}
      <section className="py-12 bg-[#ECF0F1]">

        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Stamp of the Month</h3>
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img src="/mgstamp.jpg?height=300&width=400&text=Stamp of the Month" alt="Stamp of the Month" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 md:w-1/2">
                <h4 className="font-semibold text-xl mb-2">1948 Mahatma Gandhi Memorial Issue</h4>
                <p className="text-sm text-gray-600 mb-4">This rare stamp was issued to commemorate the memory of Mahatma Gandhi, featuring his portrait and the years of his birth and death.</p>
                <div className="space-y-2 mb-4">
                  <Badge>Rare</Badge>
                  <Badge variant="outline">Historical</Badge>
                </div>
                <Link href="/mgstamp1">
                  <Button className="w-full">Learn More About This Stamp</Button>
                </Link>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Featured Sections */}
      {/* <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Featured Collections</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img src={`/placeholder.svg?height=200&width=300&text=Collection ${i}`} alt={`Collection ${i}`} className="w-full h-48 object-cover" />
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Rare Indian Stamps of the 20th Century</h4>
                  <p className="text-sm text-gray-600 mb-4">Explore a curated collection of India's most sought-after stamps.</p>
                  <Button variant="outline" className="w-full">View Collection</Button>
                </CardContent>
              </Card>
            ))} 
          </div>
        </div>
      </section> */}

      {/* Upcoming Events */}
      <section className="py-12 bg-[#ECF0F1]">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Upcoming Events</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Calendar className="h-10 w-10 text-[#E67E22]" />
                    <div>
                      <h4 className="font-semibold mb-2">National Philately Exhibition</h4>
                      <p className="text-sm text-gray-600 mb-2">Join us for the largest stamp exhibition in India.</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4" />
                        <span>May 15-17, 2024</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                        <Users className="h-4 w-4" />
                        <span>New Delhi</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Authentication Services */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Authentication Services</h3>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8">
                <h4 className="text-xl font-semibold mb-4">Verify Your Stamps</h4>
                <p className="text-gray-600 mb-4">Get expert authentication for your valuable stamps. Upload clear images and receive professional certification.</p>
                <Link href="/authentication">
                  <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
                    <Upload className="mr-2 h-4 w-4" /> Upload for Authentication
                  </Button>
                </Link>
              </div>
              <img src="/placeholder.svg?height=200&width=300&text=Authentication" alt="Authentication Process" className="w-full md:w-1/3 h-auto rounded-lg shadow-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Community Highlights */}
      <section className="py-12 bg-[#ECF0F1]">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Community Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Featured Club</h4>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src="/placeholder-club.jpg" alt="Mumbai Philatelists" />
                    <AvatarFallback>MP</AvatarFallback>
                  </Avatar>
                  <div>
                    <h5 className="font-bold">Mumbai Philatelists</h5>
                    <p className="text-sm text-gray-600">A vibrant community of stamp collectors in Mumbai.</p>
                    <Link href="/mumbai-club">
                      <Button variant="outline" className="mt-2">Join Club</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Community Testimonials</h4>
                <p className="text-sm text-gray-600">&quot;Being part of this community has expanded my knowledge and passion for philately!&quot;</p>
                <p className="mt-2 text-gray-500">- Anjali S.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
