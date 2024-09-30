'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GraduationCap, Globe, Award } from 'lucide-react'
import Navbar2 from '@/components/Navbar2'
import Footer2 from '@/components/Footer2'
import Link from 'next/link'
import Navbar3 from '@/components/Navbar3'

export default function StudentAmbassadors() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#2C3E50]">
      {/* Navigation Bar */}
      <Navbar3 />

      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <img
          src="/ambassadors.jpeg?height=500&width=1000&text=Student Ambassadors"
          alt="Student Ambassadors"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Become a Student Ambassador</h2>
            <p className="text-xl mb-8">Lead the future of philately in your campus</p>
            <Link href="/sign-page">
              <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">Apply Now</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Program Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: GraduationCap, title: "Leadership Development", description: "Enhance your leadership skills through organizing events and workshops." },
              { icon: Globe, title: "Networking Opportunities", description: "Connect with philatelists and industry experts from around the world." },
              { icon: Award, title: "Exclusive Benefits", description: "Gain access to special resources, mentorship, and recognition." }
            ].map((item, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <item.icon className="h-8 w-8 text-[#E67E22]" />
                    <h4 className="font-semibold">{item.title}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                  <Button variant="outline" className="w-full">Learn More</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ambassador Spotlight */}
      <section className="py-12 bg-[#ECF0F1]">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Ambassador Spotlight</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Priya Sharma", university: "Delhi University", achievement: "Organized largest campus stamp exhibition", image:"/priya.jpeg" },
              { name: "Rahul Patel", university: "IIT Bombay", achievement: "Launched digital philately club", image:"/rahul.jpeg" },
              { name: "Ananya Reddy", university: "University of Hyderabad", achievement: "Conducted philately workshops in 10 schools", image:"/ananya.jpeg"}
            ].map((ambassador, i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={ambassador.image} alt={ambassador.name} />
                    <AvatarFallback>{ambassador.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h4 className="font-semibold text-center mb-2">{ambassador.name}</h4>
                  <p className="text-sm text-gray-600 text-center mb-2">{ambassador.university}</p>
                  <p className="text-sm text-center mb-4">{ambassador.achievement}</p>
                  <Link href="/sign-page">
                    <Button variant="outline" className="w-full">Read Full Story</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">How to Apply</h3>
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 p-6">
                <h4 className="font-semibold text-xl mb-4">Application Process</h4>
                <ol className="list-decimal list-inside space-y-2 mb-6">
                  <li>Fill out the online application form</li>
                  <li>Submit a short essay on your passion for philately</li>
                  <li>Provide a letter of recommendation</li>
                  <li>Interview with our selection committee</li>
                </ol>
                <Link href="/sign-page">
                  <Button className="w-full">Start Your Application</Button>
                </Link>
              </div>
              <div className="md:w-1/2 bg-[#ECF0F1] p-6">
                <h4 className="font-semibold text-xl mb-4">Eligibility Criteria</h4>
                <ul className="list-disc list-inside space-y-2">
                  <li>Currently enrolled in a recognized university</li>
                  <li>Passionate about philately and stamp collecting</li>
                  <li>Strong leadership and communication skills</li>
                  <li>Ability to commit at least 5 hours per week</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 bg-[#ECF0F1]">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">What Our Ambassadors Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { quote: "Being a Student Ambassador has opened up a world of opportunities in philately that I never knew existed.", author: "Amit Kumar, University of Mumbai" },
              { quote: "The leadership skills I've gained through this program have been invaluable, both for my passion in stamps and my future career.", author: "Sneha Gupta, NIT Trichy" }
            ].map((testimonial, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <p className="italic mb-4">&quot;{testimonial.quote}&quot;</p>
                  <p className="text-sm text-gray-600">- {testimonial.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold mb-6">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { question: "What is the time commitment for Student Ambassadors?", answer: "Student Ambassadors are expected to commit at least 5 hours per week to program activities." },
              { question: "Can international students apply?", answer: "Yes, international students enrolled in Indian universities are welcome to apply." },
              { question: "Is there any financial compensation?", answer: "While the position is voluntary, Ambassadors receive numerous benefits including event sponsorships and exclusive resources." },
              { question: "How long does the ambassadorship last?", answer: "The program typically runs for one academic year, with the possibility of renewal." }
            ].map((faq, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h5 className="font-semibold mb-2">{faq.question}</h5>
                  <p className="text-sm text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 bg-[#34495E] text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-serif font-bold mb-4">Ready to Make Your Mark?</h3>
          <p className="text-xl mb-8">Join our Student Ambassador program and help shape the future of philately in India.</p>
          <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white text-lg px-8 py-3">Apply Now</Button>
        </div>
      </section>

      {/* Footer */}
      <Footer2 />
    </div>
  )
}
