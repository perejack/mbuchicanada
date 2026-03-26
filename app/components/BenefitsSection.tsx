"use client"

import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { MapIcon as Maple, Building, GraduationCap, Heart, Shield, Plane, Users, Clock } from 'lucide-react'

export default function BenefitsSection() {
  const benefits = [
    { 
      icon: Maple, 
      title: "High Quality of Life", 
      description: "Enjoy world-class healthcare, education, and social services in one of the world's most livable countries",
      color: "from-emerald-500 to-teal-500"
    },
    { 
      icon: Building, 
      title: "Thriving Economy", 
      description: "Access diverse job opportunities with competitive salaries in a stable economic environment",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: GraduationCap, 
      title: "Excellent Education", 
      description: "Top-tier universities and colleges with pathways to permanent residency for graduates",
      color: "from-indigo-500 to-purple-500"
    },
    { 
      icon: Heart, 
      title: "Multicultural Society", 
      description: "Embrace diversity in a welcoming community that celebrates cultures from around the world",
      color: "from-rose-500 to-pink-500"
    },
    { 
      icon: Shield, 
      title: "Free Healthcare", 
      description: "Comprehensive healthcare coverage for you and your family at no direct cost",
      color: "from-amber-500 to-orange-500"
    },
    { 
      icon: Plane, 
      title: "Path to Citizenship", 
      description: "Clear immigration pathways with opportunities to become a Canadian citizen",
      color: "from-sky-500 to-blue-500"
    },
    { 
      icon: Users, 
      title: "Family Sponsorship", 
      description: "Bring your loved ones to Canada with family reunification programs",
      color: "from-violet-500 to-purple-500"
    },
    { 
      icon: Clock, 
      title: "Work-Life Balance", 
      description: "Enjoy generous vacation time, parental leave, and a healthy work culture",
      color: "from-cyan-500 to-teal-500"
    },
  ]

  return (
    <section id="benefits" className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            Why Canada?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Benefits of Working in Canada
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover why thousands of professionals choose Canada for their career and life journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm hover:bg-white overflow-hidden">
                <CardContent className="flex flex-col items-center text-center p-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-800">{benefit.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

