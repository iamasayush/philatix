'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, Award } from 'lucide-react'
import Link from 'next/link'
import Navbar2 from '@/components/Navbar2'
import Footer2 from '@/components/Footer2'
import Navbar3 from '@/components/Navbar3'

// Mock data for the leaderboard
const leaderboardData = [
  { id: 1, name: "Rajesh Kumar", points: 15000, rareStamps: 23, avatar: "/rajesh.jpeg?height=80&width=80&text=RK" },
  { id: 2, name: "Priya Sharma", points: 14500, rareStamps: 21, avatar: "/priya.jpeg?height=80&width=80&text=PS" },
  { id: 3, name: "Amit Patel", points: 13800, rareStamps: 19, avatar: "/amit.jpeg?height=80&width=80&text=AP" },
  { id: 4, name: "Sneha Gupta", points: 13200, rareStamps: 18, avatar: "/sneha.jpeg?height=80&width=80&text=SG" },
  { id: 5, name: "Vikram Singh", points: 12900, rareStamps: 17, avatar: "/vikram.jpeg?height=80&width=80&text=VS" },
]

export default function LeaderboardComponent() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      <Navbar3 />

      <main 
        className="relative py-12 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg1.jpg?height=1080&width=1920&text=Philately+Background')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 z-10">
          <h1 className="text-4xl font-serif font-bold mb-8 text-center text-white">AUCSTAMP Leaderboard</h1>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-white bg-opacity-90">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4 flex items-center">
                  <Trophy className="mr-2 text-[#E67E22]" /> Top Collectors
                </h2>
                <p className="text-gray-600">
                  Our top collectors are recognized for their extensive collections and contributions to the philately community.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white bg-opacity-90">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4 flex items-center">
                  <Star className="mr-2 text-[#E67E22]" /> Rarest Stamps
                </h2>
                <p className="text-gray-600">
                  This leaderboard showcases collectors who have acquired the most rare and valuable stamps in their collections.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {leaderboardData.map((user, index) => (
              <Card key={user.id} className={`overflow-hidden bg-white bg-opacity-90 ${index === 0 ? 'border-2 border-yellow-300' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 relative">
                      {index === 0 && <Award className="absolute -left-2 -top-2 h-8 w-8 text-yellow-500 z-10" />}
                      <Avatar className="h-20 w-20 border-2 border-[#E67E22]">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-semibold">{user.name}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <Badge variant="secondary" className="text-sm">Rank #{index + 1}</Badge>
                        <span className="text-sm text-gray-600">{user.points} points</span>
                        <span className="text-sm text-gray-600">{user.rareStamps} rare stamps</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <Link href ="/sign-page">
                      <Button variant="outline">View Profile</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
          <Link href = "/sign-page">
            <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">
              View Full Leaderboard
            </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer2/>
    </div>
  )
}