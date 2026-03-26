"use client"

import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, GraduationCap, Users, Zap, ArrowRight, CheckCircle } from 'lucide-react'

export default function VisaTypesSection() {
  const visaTypes = [
    { 
      icon: Briefcase, 
      title: "Work Permit", 
      description: "For skilled professionals seeking employment opportunities with Canadian employers",
      features: ["Valid for 1-3 years", "Employer-sponsored", "Path to PR"],
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: GraduationCap, 
      title: "Student Visa", 
      description: "For international students pursuing world-class education at Canadian institutions",
      features: ["Work while studying", "Post-grad work permit", "Education tax benefits"],
      color: "from-indigo-500 to-purple-500"
    },
    { 
      icon: Users, 
      title: "Family Sponsorship", 
      description: "For those with family members who are Canadian citizens or permanent residents",
      features: ["Spouse sponsorship", "Parent sponsorship", "Dependent children"],
      color: "from-rose-500 to-pink-500"
    },
    { 
      icon: Zap, 
      title: "Express Entry", 
      description: "Fast-track immigration for skilled workers with high-demand qualifications",
      features: ["6-month processing", "No job offer required", "Direct PR pathway"],
      color: "from-amber-500 to-orange-500"
    },
  ]

  return (
    <section id="visa-types" className="py-20 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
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
            Immigration Pathways
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Visa Types We Support
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Multiple pathways to live and work in Canada based on your qualifications and goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visaTypes.map((visa, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white overflow-hidden">
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${visa.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <visa.icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-2 text-slate-800">{visa.title}</h3>
                  
                  {/* Description */}
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">{visa.description}</p>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {visa.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-1 text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors group/link"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

