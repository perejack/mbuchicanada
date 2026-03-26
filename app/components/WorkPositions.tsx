"use client"

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import ApplicationModal from './ApplicationModal'
import { Search, MapPin, DollarSign, Clock, Briefcase, ArrowRight, Sparkles, TrendingUp, Users, Globe, ChevronDown, Filter } from 'lucide-react'

const previouslyDefinedPositions = [
  {
    title: "Welder",
    description: "Master the art of metal fabrication in Canada's booming industrial sector. Work on cutting-edge projects with state-of-the-art equipment and excellent safety standards.",
    salary: "$4,333 - $6,066",
    image: "https://www.pridestaff.com/wp-content/uploads/2025/05/Welder-image-2.jpg",
    category: "Skilled Trades",
    visaType: "Express Entry",
    openings: 24
  },
  {
    title: "Housekeeper",
    description: "Create pristine environments in luxury hotels and private residences. Join a supportive team with flexible scheduling and advancement opportunities.",
    salary: "$2,600 - $2,960",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrCFct3CFWYY37cNCatYmDi8DWlAlecM4Few&s",
    category: "Hospitality",
    visaType: "Work Permit",
    openings: 38
  },
  {
    title: "Security Guard",
    description: "Protect premier establishments across Canada. Comprehensive training provided with pathways to specialized security certifications.",
    salary: "$2,773 - $3,466",
    image: "https://www.firstsecurity.co.nz/contentassets/fffe1078742740eda61301d04e888bfd/4-guards.png/PageHeaderMobile-111286-720-600-75-0,0",
    category: "Security",
    visaType: "Work Permit",
    openings: 19
  },
  {
    title: "Gardener",
    description: "Transform outdoor spaces into stunning landscapes. Work with diverse flora in Canada's beautiful parks, estates, and botanical gardens.",
    salary: "$2,600 - $3,466",
    image: "https://www.ziprecruiter.com/svc/fotomat/public-ziprecruiter/uploads/job_description_template/Gardener.jpg=ws720x480",
    category: "Landscaping",
    visaType: "Seasonal Work",
    openings: 31
  },
  {
    title: "Nanny",
    description: "Become part of a Canadian family and make a meaningful impact on children's development. Live-in options available with comprehensive benefits.",
    salary: "$2,600 - $4,333",
    image: "https://yoopies.co.uk/c/wp-content/uploads/sites/4/2023/11/ccae3c72-a4f2-464e-8df5-5894766417a9_KSASEOArticlesImages283229.jpg",
    category: "Childcare",
    visaType: "Live-in Caregiver",
    openings: 45
  },
  {
    title: "Chef",
    description: "Lead culinary excellence in Canada's vibrant food scene. Express your creativity while working with premium local ingredients.",
    salary: "$3,120 - $5,200",
    image: "https://www.escoffier.edu/wp-content/uploads/2021/09/Pastry-chef-placing-raspberries-on-a-desserts-768x512-1.jpeg",
    category: "Culinary",
    visaType: "Express Entry",
    openings: 27
  },
  {
    title: "Kitchen Helper",
    description: "Begin your culinary journey in professional kitchens. Learn from experienced chefs while building a rewarding career path.",
    salary: "$2,600 - $2,960",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvbUy3hUWcl6YSXwtwAdQq8-NdgK0LwmtE5Q&s",
    category: "Culinary",
    visaType: "Work Permit",
    openings: 52
  },
  {
    title: "Fish Plant Worker",
    description: "Join Canada's world-renowned seafood industry. Process premium Atlantic and Pacific seafood for global markets.",
    salary: "$3,033 - $4,333",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU4hNHzwufKwHTJzhzG5cvCZBU44LXlU-FqA&s",
    category: "Food Processing",
    visaType: "Seasonal Work",
    openings: 33
  },
  {
    title: "Hotel Front Desk Clerk",
    description: "Be the welcoming face of Canada's hospitality industry. Develop valuable customer service skills in a dynamic environment.",
    salary: "$2,840 - $3,773",
    image: "https://info.ehl.edu/hubfs/Front-desk-associate.jpg",
    category: "Hospitality",
    visaType: "Work Permit",
    openings: 41
  },
  {
    title: "Bartender",
    description: "Craft memorable experiences in Canada's bustling nightlife scene. Mix creative cocktails while building connections with diverse clientele.",
    salary: "Up to $4,333 (including tips)",
    image: "https://chilledmagazine.com/wp-content/uploads/2023/05/ask-a-bartender-feat-Credit_Maksym-Fesenko-_-Shutterstock.jpg",
    category: "Hospitality",
    visaType: "Work Permit",
    openings: 29
  },
  {
    title: "Light Duty Cleaner",
    description: "Maintain pristine commercial and residential spaces. Enjoy flexible hours and a supportive work environment.",
    salary: "Up to $3,120",
    image: "https://prod-de5-nsdc-prod-content.s3.ca-central-1.amazonaws.com/d99e1bd2-7af1-4172-a7aa-8f447ef822b8/NOC_4412_ed0df3d117.jpg",
    category: "Cleaning",
    visaType: "Work Permit",
    openings: 47
  },
  {
    title: "Specialized Cleaner",
    description: "Apply advanced cleaning techniques in medical, industrial, and high-end facilities. Premium compensation for specialized skills.",
    salary: "Up to $4,333",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrTA7q2Eo59v9rvja8u67rmUB9el6uXlR3jw&s",
    category: "Cleaning",
    visaType: "Work Permit",
    openings: 18
  },
  {
    title: "Janitor & Building Superintendent",
    description: "Oversee building maintenance and operations. Stable position with comprehensive responsibilities and growth potential.",
    salary: "$3,033 - $4,000",
    image: "https://liveinguardians.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fn2ng57cu%2Fproduction%2F57ffed1e9d0e3bf2f62f7d79c092d6767e4410ea-3648x2432.jpg%3Fw%3D3648%26h%3D2432&w=3840&q=75",
    category: "Maintenance",
    visaType: "Work Permit",
    openings: 22
  },
  {
    title: "Caretaker & Building Superintendent",
    description: "Manage residential properties with pride. Combine maintenance duties with tenant relations for a rewarding career.",
    salary: "$3,033 - $4,000",
    image: "https://liveinguardians.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fn2ng57cu%2Fproduction%2F57ffed1e9d0e3bf2f62f7d79c092d6767e4410ea-3648x2432.jpg%3Fw%3D3648%26h%3D2432&w=3840&q=75",
    category: "Maintenance",
    visaType: "Work Permit",
    openings: 16
  },
  {
    title: "Plumber",
    description: "Solve essential infrastructure challenges across Canada. High-demand trade with excellent compensation and job security.",
    salary: "$5,200 - $6,933",
    image: "https://www.centuracollege.edu/wp-content/uploads/2025/05/5_5-CEN-Electrician2-min-1024x683.jpg",
    category: "Skilled Trades",
    visaType: "Express Entry",
    openings: 34
  },
  {
    title: "Dry Cleaning Worker",
    description: "Master fabric care in professional cleaning facilities. Steady work with opportunities to learn specialized treatments.",
    salary: "Up to $3,466",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX-92jF0fE79LtWXPd_fEkP8LTTjplMIelmw&s",
    category: "Cleaning",
    visaType: "Work Permit",
    openings: 21
  },
  {
    title: "Housekeeping Staff",
    description: "Join elite housekeeping teams in premium establishments. Build a hospitality career with clear advancement paths.",
    salary: "Up to $3,120",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-435ANXxV3rDp1WJTmtHhy45IHWLZjjVnog&s",
    category: "Hospitality",
    visaType: "Work Permit",
    openings: 56
  }
]

const jobPositions = [
  {
    title: "Casino Worker",
    description: "Enter the exciting world of Canadian gaming and entertainment. Dynamic environment with excellent earning potential.",
    salary: "Varies widely; typically around minimum wage plus tips",
    image: "https://media.istockphoto.com/id/917153422/photo/portrait-of-a-croupier-is-holding-playing-cards-gambling-chips-on-table-black-background.jpg?s=612x612&w=0&k=20&c=NGUTl7hHdMfWTaD9WKBfLCB8pmtQYcZ3fCW6nlKiNFw=",
    category: "Gaming",
    visaType: "Work Permit",
    openings: 15
  },
  {
    title: "Hostess",
    description: "Create first impressions that last. Welcome guests to Canada's finest dining and entertainment venues.",
    salary: "Minimum wage to about $3,120 (plus tips)",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxXFO7g02MS5hlaQYbKFhTz05rAYn4bamAQ&s",
    category: "Hospitality",
    visaType: "Work Permit",
    openings: 37
  },
  {
    title: "Hotel Valet",
    description: "Provide premium concierge services at prestigious hotels. Perfect entry point into hospitality management.",
    salary: "Around minimum wage to about $3,120 (plus tips)",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUr8q5YJYrHb58M7I1WzYcf6tKmipgrTO7Dw&s",
    category: "Hospitality",
    visaType: "Work Permit",
    openings: 23
  },
  {
    title: "Electrician",
    description: "Power Canada's infrastructure and renewable energy future. Licensed trade with exceptional demand and rewards.",
    salary: "Approximately $5,200 - $6,933",
    image: "https://www.centuracollege.edu/wp-content/uploads/2025/05/5_5-CEN-Electrician2-min-1024x683.jpg",
    category: "Skilled Trades",
    visaType: "Express Entry",
    openings: 42
  },
  {
    title: "Machine Operator",
    description: "Operate advanced manufacturing equipment in modern facilities. Technical skills training provided.",
    salary: "Approximately minimum wage to about $4,333",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvMjZ7v1nPyFG_cejhAheriVV5ACdCJ53oXA&s",
    category: "Manufacturing",
    visaType: "Work Permit",
    openings: 28
  },
  {
    title: "Receptionist",
    description: "Be the professional face of Canadian businesses. Develop administrative skills in corporate environments.",
    salary: "Approximately minimum wage to about $3,786",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStins2ol8MfRUZVuJOVeNKcJB5MTuLqRypcA&s",
    category: "Administrative",
    visaType: "Work Permit",
    openings: 35
  },
  {
    title: "Secretary",
    description: "Provide essential administrative support in professional settings. Build a career in office management.",
    salary: "Approximately minimum wage to about $3,786",
    image: "https://inverconcept.co.ke/wp-content/uploads/2023/12/Corporate-secretarial-services-in-Kenya-1.jpg",
    category: "Administrative",
    visaType: "Work Permit",
    openings: 26
  },
  {
    title: "Store Keeper",
    description: "Manage inventory and operations in retail environments. Essential role in Canada's commercial sector.",
    salary: "Minimum wage to around $3,466",
    image: "https://www.workbc.ca/sites/default/files/styles/hero_image/public/NTI5NzE_ErE6dRPDcmqWImZe-1522-NOC.jpg?itok=PYvwVM07",
    category: "Retail",
    visaType: "Work Permit",
    openings: 44
  },
  {
    title: "Driver",
    description: "Keep Canada moving with essential transportation services. Multiple routes and schedules available.",
    salary: "Typically around minimum wage to about $4,333",
    image: "https://cdlschool.com/hubfs/Imported_Blog_Media/iStock-1358424193.jpeg",
    category: "Transportation",
    visaType: "Work Permit",
    openings: 39
  },
  {
    title: "Babysitter",
    description: "Provide nurturing care for children in welcoming Canadian homes. Flexible scheduling with competitive rates.",
    salary: "Typically around minimum wage to about $4,333",
    image: "https://www.care.com/c/wp-content/uploads/sites/2/2022/03/GettyImages-1297879925.jpg",
    category: "Childcare",
    visaType: "Work Permit",
    openings: 48
  },
  {
    title: "Parent's Helper",
    description: "Support busy families with childcare and light household duties. Perfect for those starting their caregiving career.",
    salary: "Typically around minimum wage to about $4,333",
    image: "https://tidyman.com.sg/wp-content/uploads/2025/01/caregiver-for-kids-1024x585.jpg",
    category: "Childcare",
    visaType: "Work Permit",
    openings: 32
  }
]

const allJobPositions = [
  ...previouslyDefinedPositions,
  ...jobPositions
].filter((job, index, self) => 
  index === self.findIndex((t) => t.title === job.title)
)

const stats = [
  { icon: Briefcase, value: "500+", label: "Active Positions" },
  { icon: Users, value: "10K+", label: "Successful Placements" },
  { icon: Globe, value: "50+", label: "Countries Served" },
  { icon: TrendingUp, value: "95%", label: "Success Rate" }
]

export default function WorkPositions() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("title")
  const [formStep, setFormStep] = useState(1)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const handleModalClose = () => {
    setSelectedJob(null)
    setFormStep(1)
  }

  const handleModalOpen = (jobTitle: string) => {
    setSelectedJob(jobTitle)
    setFormStep(1)
  }

  const filteredAndSortedJobs = useMemo(() => {
    return allJobPositions
      .filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === "title") {
          return a.title.localeCompare(b.title)
        } else if (sortBy === "salary") {
          const getMaxSalary = (salary: string) => {
            const matches = salary.match(/\d+,?\d+/g)
            return matches ? Math.max(...matches.map(n => parseInt(n.replace(',', '')))) : 0
          }
          return getMaxSalary(b.salary) - getMaxSalary(a.salary)
        }
        return 0
      })
  }, [searchTerm, sortBy])

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-20 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-indigo-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-16">
        {/* Hero Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4" />
            <span>Visa Sponsorship Available</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent leading-tight">
            Canada Jobs with Visa
            <br />
            <span className="text-4xl md:text-6xl">Sponsorship 2025</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Find High-Paying Jobs Abroad with Accommodation
          </p>

          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Your dream career in Canada awaits. Explore verified positions with competitive salaries, 
            comprehensive benefits, and full visa sponsorship support.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <stat.icon className="w-8 h-8 text-blue-500 mb-3" />
              <div className="text-3xl font-bold text-slate-800">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div 
          className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl shadow-blue-100/50 p-6 mb-12 border border-blue-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search positions by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-6 text-lg bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl transition-all duration-300"
              />
            </div>
            <div className="flex gap-3 items-center w-full lg:w-auto">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full lg:w-64 py-6 px-5 bg-slate-50 border-2 border-transparent hover:border-blue-200 rounded-2xl transition-all duration-300">
                  <Filter className="w-4 h-4 mr-2 text-blue-500" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="title" className="py-3">Sort by Title</SelectItem>
                  <SelectItem value="salary" className="py-3">Sort by Salary (High to Low)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-slate-700">{filteredAndSortedJobs.length}</span> positions available
            </span>
            <span className="hidden md:flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-500" />
              Updated daily
            </span>
          </div>
        </motion.div>

        {/* Job Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredAndSortedJobs.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
              >
                <Card className="group relative h-full overflow-hidden rounded-3xl border-0 shadow-lg hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 bg-white">
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={job.image}
                      alt={job.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-blue-700 font-medium rounded-full shadow-lg border-0">
                        {job.category}
                      </Badge>
                    </div>
                    
                    {/* Openings Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="px-3 py-1.5 bg-emerald-500/90 backdrop-blur-sm text-white font-medium rounded-full border-0">
                        {job.openings} openings
                      </Badge>
                    </div>
                    
                    {/* Title Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white drop-shadow-lg">{job.title}</h3>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    {/* Description */}
                    <p className="text-slate-600 mb-5 leading-relaxed line-clamp-3">
                      {job.description}
                    </p>

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 rounded-xl p-3">
                        <DollarSign className="w-4 h-4 text-emerald-500" />
                        <span className="font-medium text-slate-700">{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 rounded-xl p-3">
                        <MapPin className="w-4 h-4 text-blue-500" />
                        <span className="font-medium text-slate-700">{job.visaType}</span>
                      </div>
                    </div>

                    {/* Apply Button */}
                    <Button 
                      className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl shadow-lg shadow-blue-200/50 hover:shadow-xl hover:shadow-blue-300/50 transition-all duration-300 group/btn"
                      onClick={() => handleModalOpen(job.title)}
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>

                  {/* Hover Glow Effect */}
                  <motion.div 
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard === index ? 1 : 0 }}
                    style={{
                      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(99, 102, 241, 0.1))',
                    }}
                  />
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredAndSortedJobs.length === 0 && (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center">
              <Search className="w-12 h-12 text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-700 mb-2">No positions found</h3>
            <p className="text-slate-500">Try adjusting your search criteria</p>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl shadow-blue-300/30">
            <h3 className="text-2xl font-bold text-white">Can't find your dream job?</h3>
            <p className="text-blue-100 max-w-md">We add new positions daily. Subscribe to get notified about opportunities matching your profile.</p>
            <Button className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-8 py-6 rounded-2xl shadow-lg transition-all duration-300">
              Get Job Alerts
            </Button>
          </div>
        </motion.div>
      </div>

      {selectedJob && (
        <ApplicationModal
          isOpen={!!selectedJob}
          onClose={handleModalClose}
          jobTitle={selectedJob}
          currentStep={formStep}
          onStepChange={setFormStep}
        />
      )}
    </section>
  )
}
