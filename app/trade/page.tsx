'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, DollarSign, ShoppingCart, Gavel } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Badge } from '@/components/ui/badge'
import Navbar4 from '@/components/Navbar4'

export default function TradingPage() {

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar4 />

      {/* Search Bar */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input type="text" placeholder="Search for stamps, collections, or sellers..." className="pl-10 pr-4 py-2 w-full rounded-full border-2 border-[#BDC3C7] focus:border-[#E67E22] focus:ring-[#E67E22]" />
            </div>
          </div>
        </div>
      </section>

      {/* Trading Options */}
      <section className="py-12 bg-[#ECF0F1]">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Trading Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShoppingCart,
                title: "Buy Stamps",
                description: "Browse our extensive catalog of stamps from sellers across India.",
                link: "/buy-stamps", // Internal link example
              },
              {
                icon: DollarSign,
                title: "Sell Stamps",
                description: "List your stamps for sale and reach thousands of collectors.",
                link: "/sell-stamps", // External link example
                
              },
              {
                icon: Gavel,
                title: "Auctions",
                description: "Participate in exciting auctions for rare and valuable stamps.",
                link: "/auctions", // Internal link example
              }
            ].map((option, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <option.icon className="h-12 w-12 mx-auto mb-4 text-[#E67E22]" />
                  <h4 className="font-semibold text-xl mb-2">{option.title}</h4>
                  <p className="text-sm text-gray-600 mb-4">{option.description}</p>
                  
                  {/* Internal Link with Link component, external with a */}
                  {option.link ? (
                    <a href={option.link} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full">Get Started</Button>
                    </a>
                  ) : (
                    <Link href={option.link}>
                      <Button className="w-full">Get Started</Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Featured Listings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Rare Indian Definitive Set", price: "₹15,000", type: "Buy Now" },
              { title: "Vintage British Colonial Stamps", price: "₹8,500", type: "Auction" },
              { title: "Modern Error Stamps Collection", price: "₹22,000", type: "Buy Now" }
            ].map((listing, i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img src={`/placeholder.svg?height=200&width=300&text=Stamp+${i + 1}`} alt={listing.title} className="w-full h-48 object-cover" />
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">{listing.title}</h4>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold text-[#E67E22]">{listing.price}</span>
                    <Badge variant={listing.type === "Auction" ? "secondary" : "default"}>{listing.type}</Badge>
                  </div>
                  <Button variant="outline" className="w-full">View Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
