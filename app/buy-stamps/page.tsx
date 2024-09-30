'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Search, ShoppingCart, Heart, Star } from 'lucide-react'
import Footer from '@/components/Footer'
import Navbar3 from '@/components/Navbar3'
import Navbar4 from '@/components/Navbar4'

export default function BuyStampsPage() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      <Navbar4 />

      {/* Hero Section */}
      <section className="bg-[#34495E] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Buy Stamps</h1>
          <p className="text-xl mb-8">Explore our vast collection of stamps from around the world</p>
          <div className="flex flex-wrap gap-4">
            <Input 
              type="text" 
              placeholder="Search stamps..." 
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
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="w-full md:w-64 space-y-6">
              <Card>
                <CardContent className="p-4">
                  <h2 className="font-semibold text-lg mb-4">Filters</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Price Range</label>
                      <div className="flex items-center space-x-2">
                        <Input type="number" placeholder="Min" className="w-20" />
                        <span>-</span>
                        <Input type="number" placeholder="Max" className="w-20" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Country</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="india">India</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="usa">United States</SelectItem>
                          <SelectItem value="canada">Canada</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Year</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2020s">2020s</SelectItem>
                          <SelectItem value="2010s">2010s</SelectItem>
                          <SelectItem value="2000s">2000s</SelectItem>
                          <SelectItem value="1990s">1990s</SelectItem>
                          <SelectItem value="older">Older</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Condition</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mint">Mint</SelectItem>
                          <SelectItem value="used">Used</SelectItem>
                          <SelectItem value="hinged">Hinged</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button className="w-full">Apply Filters</Button>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Stamps Grid */}
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif font-bold">Available Stamps</h2>
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <img 
                      src={`/placeholder.svg?height=200&width=300&text=Stamp+${i+1}`} 
                      alt={`Stamp ${i+1}`} 
                      className="w-full h-48 object-cover"
                    />
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold">Rare Indian Definitive</h3>
                        <Badge variant="secondary">Mint</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Year: 1947</p>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-bold text-[#E67E22]">₹5,000</span>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="ml-1 text-sm">4.5</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button className="flex-grow">
                          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                        </Button>
                        <Button variant="outline" size="icon">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Pagination className="mt-8">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">1</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      2
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">3</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Vintage Indian Stamps", items: 50, price: "₹25,000" },
              { title: "British Monarchs Collection", items: 30, price: "₹18,000" },
              { title: "World War II Commemoratives", items: 40, price: "₹22,000" }
            ].map((collection, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{collection.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{collection.items} items</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-[#E67E22]">{collection.price}</span>
                    <Button variant="outline">View Collection</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Buying Guide */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">Stamp Buying Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Understanding Stamp Conditions", content: "Learn about mint, used, and other stamp conditions." },
              { title: "Identifying Rare Stamps", content: "Tips on spotting valuable and rare stamps in the market." },
              { title: "Stamp Authentication", content: "How to ensure the authenticity of your stamp purchases." }
            ].map((guide, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{guide.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{guide.content}</p>
                  <Button variant="outline">Read More</Button>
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