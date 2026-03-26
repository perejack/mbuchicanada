"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import ApplicationOptions from "./ApplicationOptions"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles, MapPin, Briefcase, Globe2, Shield } from "lucide-react"

export default function HeroSection() {
  const [isOptionsOpen, setIsOptionsOpen] = useState(false)

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/TORONTO.jpg"
        alt="Beautiful Toronto skyline at twilight"
        fill
        className="object-cover"
        priority
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full text-red-200 text-sm font-medium mb-8 border border-white/20"
          >
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span>2026 Visa Sponsorship Opportunities Now Open</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-white via-red-100 to-rose-200 bg-clip-text text-transparent">
              Canada Jobs with
            </span>
            <br />
            <span className="text-red-500">
              Visa Sponsorship 2026
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-red-100/90 mb-4 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Find High-Paying Jobs Abroad with Accommodation
          </motion.p>

          {/* Description */}
          <motion.p 
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Your dream career in Canada awaits. Explore verified positions with competitive salaries, 
            comprehensive benefits, and full visa sponsorship support.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105 group"
              onClick={() => setIsOptionsOpen(true)}
            >
              <span>Start Your Application</span>
              <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 hover:border-white/50 text-white text-lg px-10 py-7 rounded-2xl transition-all duration-300"
              onClick={() => document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Briefcase className="w-5 h-5 mr-2" />
              <span>Browse Jobs</span>
            </Button>
          </motion.div>

          {/* Feature Pills */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[
              { icon: MapPin, text: "All Provinces" },
              { icon: Briefcase, text: "500+ Positions" },
              { icon: Globe2, text: "50+ Countries" },
              { icon: Shield, text: "Verified Employers" },
            ].map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-sm font-medium text-white/90"
              >
                <item.icon className="w-4 h-4 text-rose-400" />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />

      <ApplicationOptions 
        isOpen={isOptionsOpen} 
        onClose={() => setIsOptionsOpen(false)} 
      />
    </section>
  )
}
