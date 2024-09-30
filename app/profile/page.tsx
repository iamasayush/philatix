'use client'

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import Navbar4 from "@/components/Navbar4"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, EnvelopeClosedIcon, GlobeIcon, PersonIcon } from "@radix-ui/react-icons"

export default function ProfilePageComponent() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar4 />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-[#34495E]">My Profile</h1>
        <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
          <Card>
            <CardHeader>
              <div className="flex justify-center">
                <Avatar className="w-32 h-32">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                  <AvatarFallback>SS</AvatarFallback>
                </Avatar>
              </div>
              <CardTitle className="text-center mt-4">Samayran Singh</CardTitle>
              <CardDescription className="text-center">Stamp Enthusiast</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-4">
                <div className="flex items-center">
                  <EnvelopeClosedIcon className="mr-2" />
                  <span>samayran.example@gmail.com</span>
                </div>
                <div className="flex items-center">
                  <CalendarIcon className="mr-2" />
                  <span>Joined January 2023</span>
                </div>
                <div className="flex items-center">
                  <GlobeIcon className="mr-2" />
                  <span>Madhya Pradesh, India</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Edit Profile</Button>
            </CardFooter>
          </Card>
          <div className="space-y-6">
            <Tabs defaultValue="collections">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="collections">Collections</TabsTrigger>
                <TabsTrigger value="activities">Activities</TabsTrigger>
                <TabsTrigger value="badges">Badges</TabsTrigger>
                <TabsTrigger value="Communities">Badges</TabsTrigger>

              </TabsList>
              <TabsContent value="collections">
                <Card>
                  <CardHeader>
                    <CardTitle>My Collections</CardTitle>
                    <CardDescription>Manage your stamp collections</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Rare Indian Stamps</span>
                        <span className="text-sm text-muted-foreground">23 stamps</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Vintage European Postcards</span>
                        <span className="text-sm text-muted-foreground">47 items</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Space Exploration Commemoratives</span>
                        <span className="text-sm text-muted-foreground">12 stamps</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">View All Collections</Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              <TabsContent value="activities">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                    <CardDescription>Your latest actions on AUCSTAMP</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Commented on &quot;Rare Penny Black&quot; forum post</span>
                        <span className="text-sm text-muted-foreground">2 days ago</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Attended &quot;Virtual Exhibition: Asian Stamps&quot;</span>
                        <span className="text-sm text-muted-foreground">1 week ago</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Added new stamp to &quot;Rare Indian Stamps&quot; collection</span>
                        <span className="text-sm text-muted-foreground">2 weeks ago</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">View All Activities</Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              <TabsContent value="badges">
                <Card>
                  <CardHeader>
                    <CardTitle>My Badges</CardTitle>
                    <CardDescription>Achievements and recognitions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center mb-2">
                          <PersonIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-center">Top Contributor</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-blue-400 flex items-center justify-center mb-2">
                          <GlobeIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-center">Global Collector</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-green-400 flex items-center justify-center mb-2">
                          <CalendarIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-center">1 Year Member</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">View All Badges</Button>
                  </CardFooter>
                </Card>
              </TabsContent>


              <TabsContent value="communities">
                <Card>
                  <CardHeader>
                    <CardTitle>My Badges</CardTitle>
                    <CardDescription>Achievements and recognitions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center mb-2">
                          <PersonIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-center">Top Contributor</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-blue-400 flex items-center justify-center mb-2">
                          <GlobeIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-center">Global Collector</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-green-400 flex items-center justify-center mb-2">
                          <CalendarIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-center">1 Year Member</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">View All Badges</Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
