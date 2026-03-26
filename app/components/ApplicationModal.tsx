"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  User, 
  BookOpen, 
  CheckCircle, 
  Phone, 
  Sparkles, 
  ArrowRight, 
  Loader2,
  CreditCard,
  Shield,
  Trophy,
  Zap,
  AlertCircle
} from 'lucide-react'
import { toast } from "@/hooks/use-toast"
import { initiateSTKPush, pollTransactionStatus, isValidPhoneNumber } from "@/lib/hashback-api"

interface ApplicationModalProps {
  isOpen: boolean
  onClose: () => void
  jobTitle?: string
  currentStep: number
  onStepChange: (step: number) => void
}

const educationLevels = [
  "Certificate",
  "Diploma",
  "Degree",
  "Masters",
  "Other",
  "Form Four"
]

const employmentStatuses = [
  "Employed",
  "Unemployed"
]

export default function ApplicationModal({ 
  isOpen, 
  onClose, 
  jobTitle,
  currentStep,
  onStepChange
}: ApplicationModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    nationality: "",
    educationLevel: "",
    employmentStatus: "",
    position: jobTitle || ""
  })
  
  // New flow states
  const [isLoading, setIsLoading] = useState(false)
  const [showPositionFound, setShowPositionFound] = useState(false)
  const [showFeePopup, setShowFeePopup] = useState(false)
  const [showPhonePopup, setShowPhonePopup] = useState(false)
  const [showFinalSuccess, setShowFinalSuccess] = useState(false)
  const [paymentPhone, setPaymentPhone] = useState("")
  const [checkoutId, setCheckoutId] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prevState => ({ ...prevState, [name]: value }))
  }

  const handleSelectChange = (name: string) => (value: string) => {
    setFormData(prevState => ({ ...prevState, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep === 1) {
      onStepChange(2)
      return
    }
    if (currentStep === 2) {
      // Show loader
      setIsLoading(true)
      
      // Simulate processing
      setTimeout(() => {
        setIsLoading(false)
        setShowPositionFound(true)
      }, 2000)
    }
  }

  const handleCompleteApplication = () => {
    setShowPositionFound(false)
    setShowFeePopup(true)
  }

  const handleFinishRegistration = () => {
    setShowFeePopup(false)
    setShowPhonePopup(true)
  }

  const handleSTKPush = async () => {
    if (!paymentPhone.trim()) {
      toast({
        title: "Phone Number Required",
        description: "Please enter your phone number to receive STK push.",
        duration: 3000,
      })
      return
    }

    if (!isValidPhoneNumber(paymentPhone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid M-Pesa phone number (07XX XXX XXX).",
        duration: 3000,
      })
      return
    }

    // Show processing state
    setIsLoading(true)
    setErrorMessage("")

    try {
      // Generate unique reference for registration payment
      const reference = `REG-${Date.now()}-${Math.floor(Math.random() * 1000)}`
      
      // Initiate STK Push for KES 950 registration fee
      const response = await initiateSTKPush("950", paymentPhone, reference)
      
      if (response.CheckoutRequestID) {
        setCheckoutId(response.CheckoutRequestID)
        
        // Poll for transaction status
        await pollTransactionStatus(response.CheckoutRequestID, 30, 3000)
        
        // Payment successful
        setIsLoading(false)
        setShowPhonePopup(false)
        setShowFinalSuccess(true)
        
        // Close after showing success
        setTimeout(() => {
          setShowFinalSuccess(false)
          onClose()
          onStepChange(1)
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phoneNumber: "",
            nationality: "",
            educationLevel: "",
            employmentStatus: "",
            position: jobTitle || ""
          })
          setPaymentPhone("")
          setCheckoutId("")
        }, 5000)
      } else {
        throw new Error(response.ResponseDescription || "Failed to initiate STK Push")
      }
    } catch (error) {
      setIsLoading(false)
      setErrorMessage(error instanceof Error ? error.message : "Payment failed. Please try again.")
      toast({
        title: "Payment Failed",
        description: error instanceof Error ? error.message : "Payment failed. Please try again.",
        duration: 5000,
      })
    }
  }

  const prevStep = () => onStepChange(1)

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="space-y-5">
              <motion.div 
                className="grid grid-cols-2 gap-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-semibold text-slate-700">First Name</Label>
                  <Input 
                    id="firstName" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleChange} 
                    required 
                    className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-semibold text-slate-700">Last Name</Label>
                  <Input 
                    id="lastName" 
                    name="lastName" 
                    value={formData.lastName} 
                    onChange={handleChange} 
                    required 
                    className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300"
                    placeholder="Doe"
                  />
                </div>
              </motion.div>
              
              <motion.div 
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300"
                  placeholder="john@example.com"
                />
              </motion.div>
              
              <motion.div 
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Label htmlFor="phoneNumber" className="text-sm font-semibold text-slate-700">Phone Number</Label>
                <Input 
                  id="phoneNumber" 
                  name="phoneNumber" 
                  type="tel" 
                  value={formData.phoneNumber} 
                  onChange={handleChange} 
                  required 
                  className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300"
                  placeholder="+254 7XX XXX XXX"
                />
              </motion.div>
              
              <motion.div 
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Label htmlFor="nationality" className="text-sm font-semibold text-slate-700">Nationality</Label>
                <Input 
                  id="nationality" 
                  name="nationality" 
                  value={formData.nationality} 
                  onChange={handleChange} 
                  required 
                  className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300"
                  placeholder="Kenyan"
                />
              </motion.div>
            </div>
          </motion.div>
        )
      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="space-y-5">
              <motion.div 
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Label htmlFor="educationLevel" className="text-sm font-semibold text-slate-700">Level of Education</Label>
                <Select onValueChange={handleSelectChange("educationLevel")} value={formData.educationLevel}>
                  <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300">
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    {educationLevels.map((level) => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>
              
              <motion.div 
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Label htmlFor="employmentStatus" className="text-sm font-semibold text-slate-700">Employment Status</Label>
                <Select onValueChange={handleSelectChange("employmentStatus")} value={formData.employmentStatus}>
                  <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300">
                    <SelectValue placeholder="Select employment status" />
                  </SelectTrigger>
                  <SelectContent>
                    {employmentStatuses.map((status) => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>
              
              <motion.div 
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Label htmlFor="position" className="text-sm font-semibold text-slate-700">Position Applying For</Label>
                <Input 
                  id="position" 
                  name="position" 
                  value={formData.position} 
                  onChange={handleChange} 
                  required 
                  className="h-12 border-2 border-slate-200 focus:border-red-500 rounded-xl transition-all duration-300"
                />
              </motion.div>
            </div>
          </motion.div>
        )
      default:
        return null
    }
  }

  return (
    <>
      {/* Main Application Modal */}
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto p-0 bg-white rounded-3xl shadow-2xl border-0">
          {/* Header */}
          <motion.div 
            className="relative bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 p-8 text-white overflow-hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute -bottom-20 -left-20 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </div>
            
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 mx-auto"
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              
              <DialogTitle className="text-2xl md:text-3xl font-bold text-center mb-2">
                Apply for {jobTitle}
              </DialogTitle>
              <DialogDescription className="text-white/80 text-center text-sm md:text-base">
                Complete the form below to start your journey to Canada
              </DialogDescription>
            </div>
          </motion.div>

          {/* Progress Steps */}
          <motion.div 
            className="flex justify-center items-center gap-2 px-6 py-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className={`flex flex-col items-center ${currentStep >= 1 ? 'text-red-600' : 'text-gray-300'}`}>
              <motion.div 
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-1 transition-all duration-300 ${currentStep >= 1 ? 'bg-gradient-to-br from-red-500 to-rose-500 shadow-lg shadow-red-200' : 'bg-gray-100'}`}
                animate={currentStep >= 1 ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                <User className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xs font-medium">Personal</span>
            </div>
            
            <motion.div 
              className={`h-0.5 w-8 ${currentStep >= 2 ? 'bg-gradient-to-r from-red-500 to-rose-500' : 'bg-gray-200'}`}
              initial={{ width: 0 }}
              animate={{ width: currentStep >= 2 ? 32 : 32 }}
              transition={{ duration: 0.5 }}
            />
            
            <div className={`flex flex-col items-center ${currentStep >= 2 ? 'text-red-600' : 'text-gray-300'}`}>
              <motion.div 
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-1 transition-all duration-300 ${currentStep >= 2 ? 'bg-gradient-to-br from-red-500 to-rose-500 shadow-lg shadow-red-200' : 'bg-gray-100'}`}
                animate={currentStep >= 2 ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <BookOpen className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xs font-medium">Education</span>
            </div>
          </motion.div>

          {/* Form Content */}
          <div className="px-6 pb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>
              
              <motion.div 
                className="flex justify-between mt-8 gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {currentStep > 1 && (
                  <Button 
                    type="button" 
                    onClick={prevStep} 
                    variant="outline"
                    className="flex-1 h-12 border-2 border-slate-200 hover:border-red-300 hover:bg-red-50 rounded-xl transition-all duration-300 font-semibold"
                  >
                    Previous
                  </Button>
                )}
                <Button 
                  type="submit" 
                  className="flex-1 h-12 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-xl shadow-lg shadow-red-200 hover:shadow-red-300 transition-all duration-300 font-semibold flex items-center justify-center gap-2"
                >
                  {currentStep === 1 ? (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Submit Application
                      <Zap className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </motion.div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Loading Modal */}
      <Dialog open={isLoading} onOpenChange={() => {}}>
        <DialogContent className="w-[95vw] max-w-[400px] p-0 bg-white rounded-3xl shadow-2xl border-0 overflow-hidden">
          <motion.div 
            className="flex flex-col items-center justify-center p-10 bg-gradient-to-br from-slate-50 to-red-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Animated Loader */}
            <div className="relative mb-6">
              <motion.div 
                className="w-20 h-20 border-4 border-red-100 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute top-0 left-0 w-20 h-20 border-4 border-transparent border-t-red-600 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Loader2 className="w-8 h-8 text-red-600" />
              </motion.div>
            </div>
            
            <motion.h3 
              className="text-xl font-bold text-slate-800 mb-2"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Processing Application
            </motion.h3>
            
            <motion.p 
              className="text-slate-600 text-center"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Finding the perfect position for you...
            </motion.p>
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Position Found Modal */}
      <Dialog open={showPositionFound} onOpenChange={() => {}}>
        <DialogContent className="w-[95vw] max-w-[450px] p-0 bg-white rounded-3xl shadow-2xl border-0 overflow-hidden">
          <motion.div 
            className="relative bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 p-8 text-white overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
            
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
              
              <motion.h2 
                className="text-2xl md:text-3xl font-bold mb-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Position Found!
              </motion.h2>
              
              <motion.p 
                className="text-white/90"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                We've matched you with an available position
              </motion.p>
            </div>
          </motion.div>
          
          <div className="p-6">
            <motion.div 
              className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-5 mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">Great News!</h3>
                  <p className="text-sm text-slate-600">
                    Your profile matches our requirements. Complete your registration to secure your position.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button 
                onClick={handleCompleteApplication}
                className="w-full h-14 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-2xl shadow-lg shadow-red-200 hover:shadow-red-300 transition-all duration-300 font-bold text-lg flex items-center justify-center gap-2"
              >
                Complete Application
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Registration Fee Modal */}
      <Dialog open={showFeePopup} onOpenChange={() => {}}>
        <DialogContent className="w-[95vw] max-w-[450px] p-0 bg-white rounded-3xl shadow-2xl border-0 overflow-hidden">
          <motion.div 
            className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 p-8 text-white overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
            
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <CreditCard className="w-10 h-10 text-white" />
              </motion.div>
              
              <motion.h2 
                className="text-2xl md:text-3xl font-bold mb-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Registration Fee
              </motion.h2>
              
              <motion.p 
                className="text-white/90"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                One-time fee for job placement
              </motion.p>
            </div>
          </motion.div>
          
          <div className="p-6">
            <motion.div 
              className="text-center mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent mb-2">
                KES 950
              </div>
              <p className="text-slate-600 text-sm">One-time registration fee</p>
            </motion.div>
            
            <motion.div 
              className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5 mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">Secure Your Position</h3>
                  <p className="text-sm text-slate-600">
                    This fee guarantees your job placement and covers processing costs.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button 
                onClick={handleFinishRegistration}
                className="w-full h-14 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-all duration-300 font-bold text-lg flex items-center justify-center gap-2"
              >
                Finish Registration
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Phone Number Modal */}
      <Dialog open={showPhonePopup} onOpenChange={() => {}}>
        <DialogContent className="w-[95vw] max-w-[450px] p-0 bg-white rounded-3xl shadow-2xl border-0 overflow-hidden">
          <motion.div 
            className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-8 text-white overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
            
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <Phone className="w-10 h-10 text-white" />
              </motion.div>
              
              <motion.h2 
                className="text-2xl md:text-3xl font-bold mb-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Enter Phone Number
              </motion.h2>
              
              <motion.p 
                className="text-white/90"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Receive STK push for payment
              </motion.p>
            </div>
          </motion.div>
          
          <div className="p-6">
            <motion.div 
              className="space-y-2 mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="paymentPhone" className="text-sm font-semibold text-slate-700">M-Pesa Phone Number</Label>
              <Input 
                id="paymentPhone"
                type="tel"
                value={paymentPhone}
                onChange={(e) => setPaymentPhone(e.target.value)}
                placeholder="07XX XXX XXX"
                maxLength={10}
                className="h-14 text-lg border-2 border-slate-200 focus:border-blue-500 rounded-xl transition-all duration-300 font-mono"
              />
              <p className="text-xs text-slate-500">You'll receive an STK push on this number</p>
              {errorMessage && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-600 text-sm mt-2"
                >
                  <AlertCircle className="w-4 h-4" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}
            </motion.div>
            
            <motion.div 
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">Secure Payment</h3>
                  <p className="text-sm text-slate-600">
                    You'll receive an STK push prompt. Enter your M-Pesa PIN to complete payment.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button 
                onClick={handleSTKPush}
                disabled={!isValidPhoneNumber(paymentPhone) || isLoading}
                className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-300 font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Send STK Push (KES 950)
                    <Zap className="w-5 h-5" />
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Final Success Modal */}
      <Dialog open={showFinalSuccess} onOpenChange={() => {}}>
        <DialogContent className="w-[95vw] max-w-[450px] p-0 bg-white rounded-3xl shadow-2xl border-0 overflow-hidden">
          <motion.div 
            className="relative bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 p-8 text-white overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div 
                className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.4, 1],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
              />
            </div>
            
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <CheckCircle className="w-12 h-12 text-white" />
              </motion.div>
              
              <motion.h2 
                className="text-2xl md:text-3xl font-bold mb-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Registration Successful!
              </motion.h2>
              
              <motion.p 
                className="text-white/90 text-lg"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Position Secured
              </motion.p>
            </div>
          </motion.div>
          
          <div className="p-6">
            <motion.div 
              className="space-y-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Congratulations!</h3>
                    <p className="text-sm text-slate-600">
                      Your registration is complete. You'll receive further instructions via email and WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Next Steps</h3>
                    <p className="text-sm text-slate-600">
                      Our team will contact you within 24-48 hours to discuss your placement details.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6"
            >
              <p className="text-center text-sm text-slate-500">
                Closing automatically in 5 seconds...
              </p>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
