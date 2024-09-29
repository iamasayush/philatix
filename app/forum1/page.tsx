'use client'

import React from 'react'
import { Search, MessageSquare, Users, Star, PinIcon, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'
import Navbar2 from '@/components/Navbar2'
import Footer2 from '@/components/Footer2'

export default function ForumPageComponent() {
  const forumCategories = [
    { name: "General Discussion", icon: MessageSquare, topics: 156, posts: 1243 },
    { name: "Stamp Identification", icon: Search, topics: 89, posts: 567 },
    { name: "Trading Corner", icon: Users, topics: 78, posts: 890 },
    { name: "Philatelic Events", icon: Star, topics: 45, posts: 234 },
  ]

  const recentDiscussions = [
    { title: "Need help identifying this rare Indian stamp", author: "StampCollector23", replies: 12, views: 89, lastPost: "2 hours ago" },
    { title: "Upcoming philatelic exhibition in Mumbai", author: "EventOrganizer", replies: 8, views: 103, lastPost: "5 hours ago" },
    { title: "Best practices for storing valuable stamps", author: "PreservationExpert", replies: 15, views: 176, lastPost: "1 day ago" },
    { title: "Looking to trade Gandhi centenary stamps", author: "TradeMaster99", replies: 6, views: 67, lastPost: "2 days ago" },
  ]

  const pinnedTopics = [
    { title: "Forum Rules and Guidelines", author: "Admin", replies: 23, views: 1205, lastPost: "1 week ago" },
    { title: "Monthly Stamp Showcase Thread", author: "Moderator", replies: 45, views: 876, lastPost: "2 days ago" },
  ]

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar2/>

      {/* Forum Header */}
      <header className="bg-[#34495E] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif font-bold mb-4">PhilatelyIndia Forum</h1>
          <p className="text-xl mb-8">Connect, discuss, and share your passion for stamps with fellow philatelists</p>
          <div className="flex space-x-4">
            <Link href ="/sign-page">
            <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">Start a New Topic</Button>
            </Link>
            <Link href ="/sign-page">
            <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
              View My Discussions
            </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Forum Categories */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-serif font-bold mb-6">Forum Categories</h2>
            <Link href = "/sign-page">
            <div className="space-y-4">
              {forumCategories.map((category, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <category.icon className="h-8 w-8 text-[#E67E22]" />
                        <div>
                          <h3 className="font-semibold text-lg">{category.name}</h3>
                          <p className="text-sm text-gray-600">
                            {category.topics} topics · {category.posts} posts
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-6 w-6 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            </Link>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Search */}
            <Card>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input type="text" placeholder="Search forum..." className="pl-10 pr-4 py-2 w-full rounded-full border-2 border-[#BDC3C7] focus:border-[#E67E22] focus:ring-[#E67E22]" />
                </div>
              </CardContent>
            </Card>

            {/* Pinned Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-serif">Pinned Topics</CardTitle>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-4">
                  {pinnedTopics.map((topic, index) => (
                    <li key={index} className="border-b border-gray-200 last:border-b-0 pb-4 last:pb-0">
                      <div className="flex items-start space-x-2">
                        <PinIcon className="h-5 w-5 text-[#E67E22] mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold hover:text-[#E67E22] transition-colors duration-300">
                            <Link href="#">{topic.title}</Link>
                          </h4>
                          <p className="text-sm text-gray-600">
                            By {topic.author} · {topic.replies} replies · {topic.views} views
                          </p>
                          <p className="text-xs text-gray-500 mt-1">Last post: {topic.lastPost}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Discussions */}
        <div className="mt-12">
          <h2 className="text-2xl font-serif font-bold mb-6">Recent Discussions</h2>
          <div className="space-y-4">
            {recentDiscussions.map((discussion, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg hover:text-[#E67E22] transition-colors duration-300">
                        <Link href="#">{discussion.title}</Link>
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Started by {discussion.author} · {discussion.replies} replies · {discussion.views} views
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Last post: {discussion.lastPost}</p>
                    </div>
                    <Link href = "/sign-page">
                    <Button variant="outline" size="sm">View Topic</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
          <Link href = "/sign-page">
            <Button variant="outline">View More Discussions</Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer2/>
    </div>
  )
}