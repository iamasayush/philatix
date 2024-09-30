'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Footer from '@/components/Footer'
import Navbar2 from '@/components/Navbar2'
import Navbar4 from '@/components/Navbar4'

export default function StampOfTheMonthComponent() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      <Navbar4/>

      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-serif font-bold mb-8 text-center">Stamp of the Month</h1>

        <Card className="overflow-hidden max-w-4xl mx-auto">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img 
                src="/mgstamp.jpg" 
                alt="1948 Mahatma Gandhi Memorial Issue" 
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-6 md:w-1/2">
              <h2 className="font-semibold text-2xl mb-4">1948 Mahatma Gandhi Memorial Issue</h2>
              <div className="space-x-2 mb-4">
                <Badge>Rare</Badge>
                <Badge variant="outline">Historical</Badge>
              </div>
              <p className="text-gray-600 mb-6">
                This rare stamp was issued to commemorate the memory of Mahatma Gandhi, featuring his portrait and the years of his birth and death. It holds significant historical and philatelic value, being one of the most sought-after stamps in Indian philately.
              </p>
              <h3 className="font-semibold text-xl mb-2">Stamp Details</h3>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Issue Date: August 15, 1948</li>
                <li>Denomination: 3½ Annas</li>
                <li>Color: Purple</li>
                <li>Printing Method: Photogravure</li>
                <li>Perforation: 14</li>
              </ul>
              <h3 className="font-semibold text-xl mb-2">Historical Significance</h3>
              <p className="text-gray-600 mb-6">
                This stamp was released on the first anniversary of India&apos;s independence, making it a poignant tribute to the Father of the Nation. It was part of a set of four stamps, with this particular denomination being the most iconic.
              </p>
              <Button className="w-full">Learn More About Indian Commemorative Stamps</Button>
            </CardContent>
          </div>
        </Card>

        <section className="mt-12">
          <h2 className="text-2xl font-serif font-bold mb-6">Why This Stamp Matters</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-4">Philatelic Value</h3>
                <p className="text-gray-600">
                  The 1948 Gandhi Memorial Issue is highly prized among collectors due to its limited print run and historical significance. Well-preserved specimens can fetch substantial prices at auctions.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-4">Cultural Impact</h3>
                <p className="text-gray-600">
                  This stamp serves as a miniature ambassador of Indian culture and history, showcasing the global influence of Mahatma Gandhi&apos;s philosophy of non-violence and civil rights.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
