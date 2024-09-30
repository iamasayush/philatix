'use client'

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

export default function AuthPageComponent() {
  const [showPassword, setShowPassword] = useState(false)
  const [userRole, setUserRole] = useState("")

  const togglePasswordVisibility = () => setShowPassword(!showPassword)

  return (
    <div className="min-h-screen bg-cover bg-center text-[#2C3E50]" style={{ backgroundImage: "url('/bg1.jpg')" }}>
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          <Card className="w-full md:w-1/2 max-w-md">
            <CardContent className="p-6">
              <h1 className="text-4xl font-serif font-bold text-center mb-8 text-[#E67E22]">AUCSTAMP</h1>
              <Tabs defaultValue="signin" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signin">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
                <TabsContent value="signin">
                  <form className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input id="email" type="email" placeholder="Enter your email" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input 
                          id="password" 
                          type={showPassword ? "password" : "text"} 
                          placeholder="Enter your password" 
                          className="pl-10 pr-10" 
                        />
                        <button 
                          type="button" 
                          onClick={togglePasswordVisibility} 
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signin-role">User Role</Label>
                      <Select onValueChange={setUserRole} value={userRole}>
                        <SelectTrigger id="signin-role">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="student">Cheif Postmartem Circle</SelectItem>
                          <SelectItem value="Philatalists">Philatelists</SelectItem>
                          <SelectItem value="admin">Philatelic Community/Clubs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                    <Link href="/mainpage">
                      <Button className=" w-full bg-[#E67E22] hover:bg-[#D35400] text-white">Sign In</Button>
                    </Link>
                    </div>
                  </form>
                  <p className="text-center text-sm text-gray-600 mt-4">
                    Forgot your password? <a href="#" className="text-[#E67E22] hover:underline">Reset it here</a>
                  </p>
                </TabsContent>
                <TabsContent value="signup">
                  <form className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input id="name" type="text" placeholder="Enter your full name" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input id="signup-email" type="email" placeholder="Enter your email" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input 
                          id="signup-password" 
                          type={showPassword ? "password" : "text"} 
                          placeholder="Create a password" 
                          className="pl-10 pr-10" 
                        />
                        <button 
                          type="button" 
                          onClick={togglePasswordVisibility} 
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-role">User Role</Label>
                      <Select onValueChange={setUserRole} value={userRole}>
                        <SelectTrigger id="signup-role">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="student">Cheif Postmartem Circle</SelectItem>
                          <SelectItem value="Philatalists">Philatelists</SelectItem>
                          <SelectItem value="admin">Philatelic Community/Clubs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                    <Link href="/mainpage">
                      <Button className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white">Sign Up</Button>
                    </Link>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}