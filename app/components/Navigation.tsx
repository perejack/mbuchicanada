"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Lock, MapPin, Briefcase, Menu, X } from 'lucide-react'
import { CVBDialog } from './CVBDialog'
import { UnreadCounter } from './UnreadCounter'
import { motion, AnimatePresence } from 'framer-motion'

export function Navigation() {
  const [isCVBDialogOpen, setIsCVBDialogOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "#benefits", label: "Benefits" },
    { href: "#visa-types", label: "Visa Types" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#faq", label: "FAQ" },
  ]

  return (
    <nav className="container mx-auto px-4 lg:px-6 py-3">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20 group-hover:shadow-red-500/40 transition-all duration-300">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              CanadaWork
            </span>
            <span className="text-xs text-slate-500 -mt-0.5 hidden sm:block">Visa Sponsorship Jobs</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-slate-600 hover:text-red-600 font-medium rounded-lg hover:bg-red-50 transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          <Button 
            asChild 
            className="hidden sm:flex bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300"
          >
            <a href="/blog" className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Latest Jobs</span>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">NEW</span>
            </a>
          </Button>
          
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCVBDialogOpen(true)}
              className="text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
            >
              <Lock className="h-5 w-5" />
            </Button>
            <UnreadCounter />
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="pt-4 pb-2 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl font-medium transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <Button 
                  asChild 
                  className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-lg"
                >
                  <a href="/blog" className="flex items-center justify-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    <span>Latest Jobs</span>
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CVBDialog 
        isOpen={isCVBDialogOpen}
        onClose={() => setIsCVBDialogOpen(false)}
      />
    </nav>
  )
}
