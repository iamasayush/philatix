'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
/* import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion" */
import { Upload, BarChart, Camera } from 'lucide-react'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import Navbar4 from '@/components/Navbar4'

export default function SellStampsPage() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      <Navbar4 />

      {/* Hero Section */}
      <section className="bg-[#27AE60] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Sell Your Stamps</h1>
          <p className="text-xl mb-8">Turn your stamp collection into cash with our easy selling process</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Selling Process */}
            <Card className="md:col-span-2">
              <CardContent className="p-6">
                <h2 className="text-2xl font-serif font-bold mb-6">How to Sell Your Stamps</h2>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#27AE60] text-white font-bold mr-3">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Prepare Your Stamps</h3>
                      <p className="text-gray-600">Ensure your stamps are clean and well-preserved. Sort them by country, year, or theme.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#27AE60] text-white font-bold mr-3">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Take Quality Photos</h3>
                      <p className="text-gray-600">Capture clear, well-lit images of your stamps. Include close-ups of any unique features or markings.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#27AE60] text-white font-bold mr-3">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Create Your Listing</h3>
                      <p className="text-gray-600">Fill out the listing form with accurate details about your stamps, including condition, year, and origin.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#27AE60] text-white font-bold mr-3">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Set Your Price</h3>
                      <p className="text-gray-600">Research similar stamps to determine a competitive price, or use our price suggestion tool.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#27AE60] text-white font-bold mr-3">
                      5
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Publish and Wait</h3>
                      <p className="text-gray-600">Once your listing is live, interested buyers will contact you. Be ready to answer questions and negotiate.</p>
                    </div>
                  </li>
                </ol>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-serif font-bold mb-4">Seller Dashboard</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Active Listings</p>
                    <p className="text-2xl font-bold">12</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Sales</p>
                    <p className="text-2xl font-bold">₹45,000</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avg. Sale Price</p>
                    <p className="text-2xl font-bold">₹3,750</p>
                  </div>
                  <Button className="w-full">
                    <BarChart className="mr-2 h-4 w-4" /> View Full Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Create Listing Form */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6">Create Your Listing</h2>
          <Card>
            <CardContent className="p-6">
              <form className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Listing Title
                  </label>
                  <Input id="title" placeholder="e.g., Rare Indian Definitive Stamp 1947" />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <Textarea id="description" placeholder="Describe your stamp in detail..." />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                      Country of Origin
                    </label>
                    <Select>
                      <SelectTrigger id="country">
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
                    <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
                      Year of Issue
                    </label>
                    <Input id="year" type="number" placeholder="e.g., 1947" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-1">
                      Condition
                    </label>
                    <Select>
                      <SelectTrigger id="condition">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mint">Mint</SelectItem>
                        <SelectItem value="used">Used</SelectItem>
                        <SelectItem value="hinged">Hinged</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                      Price (₹)
                    </label>
                    <Input id="price" type="number" placeholder="e.g., 5000" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Images
                  </label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-medium text-[#27AE60] hover:text-[#2C3E50]">
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  <Camera className="mr-2 h-4 w-4" /> Create Listing
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
