'use client'

import React from 'react'
import { Upload, CheckCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from 'next/link'
import Navbar2 from '@/components/Navbar2'
import Footer2 from '@/components/Footer2'

export default function StampAuthentication() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar2/>

      {/* Authentication Header */}
      <header className="bg-[#34495E] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif font-bold mb-4">Stamp Authentication Service</h1>
          <p className="text-xl mb-8">Verify the authenticity and value of your stamps with our expert team</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Authentication Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Submit Your Stamp for Authentication</CardTitle>
                <CardDescription>Please provide detailed information about your stamp for accurate authentication.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="stamp-name" className="text-sm font-medium">Stamp Name/Title</label>
                    <Input id="stamp-name" placeholder="e.g., 1948 Mahatma Gandhi Memorial Issue" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="country-of-origin" className="text-sm font-medium">Country of Origin</label>
                    <Input id="country-of-origin" placeholder="e.g., India" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="year-of-issue" className="text-sm font-medium">Year of Issue</label>
                    <Input id="year-of-issue" placeholder="e.g., 1948" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-medium">Description</label>
                    <Textarea id="description" placeholder="Provide a detailed description of the stamp, including any unique features or markings" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Upload Images</label>
                    <div className="flex items-center justify-center w-full">
                      <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-10 h-10 mb-3 text-gray-400" />
                          <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-gray-500">PNG, JPG or TIFF (MAX. 800x400px)</p>
                        </div>
                        <input id="dropzone-file" type="file" className="hidden" multiple />
                      </label>
                    </div>
                  </div>
                  <Link href="/sign-page">
                  <Button type="submit" className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white">Submit for Authentication</Button>
                  </Link>
                  </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Authentication Process */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-serif">Authentication Process</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Submit your stamp details and images</li>
                  <li>Our experts review your submission</li>
                  <li>Receive a detailed authentication report</li>
                  <li>Option for certification if authenticated</li>
                </ol>
              </CardContent>
            </Card>

            {/* Why Authenticate? */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-serif">Why Authenticate?</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Verify the genuineness of your stamps</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Increase the value of your collection</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Protect yourself from forgeries</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Get expert insights on your stamps</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* FAQs */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-serif">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How long does the authentication process take?</AccordionTrigger>
                    <AccordionContent>
                      The authentication process typically takes 7-10 business days from the date we receive your submission.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>What if my stamp is found to be inauthentic?</AccordionTrigger>
                    <AccordionContent>
                      If your stamp is found to be inauthentic, we will provide a detailed report explaining our findings. This information can still be valuable for educational purposes.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can I authenticate multiple stamps at once?</AccordionTrigger>
                    <AccordionContent>
                      Yes, you can submit multiple stamps for authentication. Please use a separate form for each stamp to ensure accurate processing.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer2/>
    </div>
  )
}