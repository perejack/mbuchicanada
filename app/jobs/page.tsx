import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Briefcase, MapPin, Clock, Shield, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Jobs in Canada with Visa Sponsorship 2025 | Work Permit & Express Entry',
  description: 'Find jobs in Canada for foreigners with visa sponsorship. Immediate openings for nanny jobs, driver jobs, cleaner jobs. Easy Canada work permit application & express entry. Apply today!',
  keywords: [
    // High-Value Job Keywords
    'jobs in canada for foreigners with visa sponsorship',
    'visa sponsorship jobs in canada for foreigners',
    'canada jobs for foreigners with visa sponsorship',
    'job opportunities in canada with visa sponsorship',
    // Specific Job Types
    'nanny jobs in canada',
    'driver jobs in canada',
    'cleaner jobs in canada',
    'entry level jobs in canada',
    'skilled worker jobs in canada',
    // Immigration Keywords
    'canada work permit',
    'express entry canada',
    'canada immigration visa',
    'canada visa work visa',
    'student visa canada',
    // Job Search Keywords
    'jobs hiring near me',
    'job openings near me',
    'jobs available near me',
    'canada job vacancy',
    'job opportunities in canada'
  ],
  openGraph: {
    title: 'Jobs in Canada with Visa Sponsorship 2025 | Work Permit & Express Entry',
    description: 'Find jobs in Canada for foreigners with visa sponsorship. Immediate openings for nanny jobs, driver jobs, cleaner jobs. Easy Canada work permit application & express entry.',
    type: 'website',
    url: 'https://globaldigitalexperts.info/jobs',
  }
}

const jobCategories = [
  {
    title: 'Nanny Jobs in Canada with Visa Sponsorship',
    description: 'Find nanny and caregiver positions with visa sponsorship. Immediate openings for foreigners with work permit assistance.',
    salary: '$30,000 - $45,000/year',
    requirements: ['Basic English proficiency', 'Childcare experience preferred', 'Clean background check', 'Work permit sponsorship provided'],
    url: '/jobs/nanny-jobs-canada',
    keywords: ['nanny jobs', 'caregiver jobs', 'childcare work in canada'],
    icon: '👶',
    color: 'from-rose-500 to-pink-500'
  },
  {
    title: 'Driver Jobs in Canada for Foreigners',
    description: 'Immediate openings for delivery, taxi, and commercial driving positions with work permit sponsorship for foreigners.',
    salary: '$35,000 - $65,000/year',
    requirements: ['Valid driver\'s license', 'Clean driving record', 'English communication skills', 'Visa sponsorship available'],
    url: '/jobs/driver-jobs-canada',
    keywords: ['driver jobs', 'delivery jobs', 'transport jobs canada'],
    icon: '🚗',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Cleaner Jobs in Canada with Work Permit',
    description: 'Housekeeping and commercial cleaning positions with visa sponsorship. No experience needed, training provided.',
    salary: '$28,000 - $40,000/year',
    requirements: ['No experience required', 'Full training provided', 'Work permit assistance included', 'Immediate start available'],
    url: '/jobs/cleaner-jobs-canada',
    keywords: ['cleaning jobs', 'housekeeping jobs', 'janitorial work canada'],
    icon: '🧹',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Entry Level Jobs in Canada for Foreigners',
    description: 'Start your career in Canada with entry-level positions. Visa sponsorship and work permit support provided.',
    salary: '$30,000 - $45,000/year',
    requirements: ['No experience needed', 'Training available', 'Work visa sponsorship', 'Entry-level opportunities'],
    url: '/jobs/entry-level-jobs-canada',
    keywords: ['entry level work', 'starter jobs', 'beginner jobs canada'],
    icon: '🚀',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    title: 'Skilled Worker Jobs through Express Entry Canada',
    description: 'Professional opportunities through Express Entry system. Fast-track your Canadian immigration.',
    salary: '$45,000 - $90,000/year',
    requirements: ['Relevant qualifications', 'Work experience', 'Express Entry eligible', 'Skilled worker program'],
    url: '/jobs/skilled-worker-jobs-canada',
    keywords: ['skilled jobs', 'professional work', 'express entry jobs'],
    icon: '⚡',
    color: 'from-amber-500 to-orange-500'
  }
]

export default function JobCategories() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              <Briefcase className="w-4 h-4" />
              2025 Visa Sponsorship Opportunities
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Jobs in Canada with Visa
              <br />
              <span className="text-cyan-300">Sponsorship 2025</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Find immediate job openings in Canada for foreigners with visa sponsorship and work permit support.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Immigration Quick Links */}
        <section className="mb-12" aria-label="Immigration Resources">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-6 md:p-8 border border-blue-100">
            <h2 className="text-xl font-semibold mb-6 text-slate-800">Quick Immigration Links</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: 'Canada Work Permit Guide', href: '/visa/work-permit', icon: Shield },
                { title: 'Express Entry Program', href: '/visa/express-entry', icon: ArrowRight },
                { title: 'Student Visa Application', href: '/visa/student-visa', icon: Clock },
              ].map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <link.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-blue-700 font-medium group-hover:text-blue-800">{link.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Job Categories */}
        <section className="mb-12" aria-label="Job Categories">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-800">Latest Job Opportunities</h2>
            <span className="text-sm text-slate-500 bg-slate-100 px-4 py-2 rounded-full">
              Updated daily
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {jobCategories.map((category, index) => (
              <article
                key={category.title}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100"
              >
                <div className="p-6">
                  {/* Header with Icon */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {category.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{category.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-slate-500">All Provinces</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 mb-4 leading-relaxed">{category.description}</p>

                  {/* Salary */}
                  <div className="flex items-center gap-2 mb-4 bg-emerald-50 rounded-lg px-4 py-2">
                    <span className="text-sm font-medium text-emerald-700">💰 Salary Range:</span>
                    <span className="text-sm font-bold text-emerald-600">{category.salary}</span>
                  </div>

                  {/* Requirements */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Requirements:</h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {category.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Apply Button */}
                  <Link
                    href={category.url}
                    className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 group/btn"
                  >
                    Apply Now - Visa Sponsorship Available
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SEO Content */}
        <section className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-slate-100" aria-label="Additional Information">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Work in Canada with Visa Sponsorship - Complete Guide</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 leading-relaxed mb-6">
              Looking for job opportunities in Canada for foreigners? Our comprehensive job board features positions 
              with visa sponsorship across various industries. Whether you&apos;re seeking nanny jobs, 
              driver positions, cleaning work, or skilled professional roles through Express Entry Canada, 
              we connect you with Canadian employers offering work permits and immigration support.
            </p>

            <h3 className="text-xl font-semibold text-slate-800 mb-4">Why Choose Canada for Employment in 2025?</h3>
            <ul className="grid md:grid-cols-2 gap-3 mb-6">
              {[
                'Competitive salaries with comprehensive benefits packages',
                'Free healthcare and high quality of life',
                'Diverse, multicultural work environment',
                'Clear path to permanent residence through Express Entry',
                'Family sponsorship opportunities available',
                'Job opportunities in Canada for foreigners in all sectors'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-2 text-slate-600">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-slate-800 mb-4">Canada Immigration Pathways 2025</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Canada offers multiple immigration pathways for foreign workers. The Express Entry system provides 
              fast-track processing for skilled workers, while specific work permits cater to various job categories. 
              Student visa holders can transition to work through post-graduation work permits, and there are 
              special programs for entry-level positions with visa sponsorship.
            </p>

            <h3 className="text-xl font-semibold text-slate-800 mb-4">Employment Opportunities Across Canada</h3>
            <p className="text-slate-600 leading-relaxed">
              Find jobs hiring near me in major Canadian cities. Whether you&apos;re looking for entry-level positions 
              or skilled worker opportunities, our job listings include immediate openings with work permit sponsorship. 
              Apply today and start your journey to living and working in Canada.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 md:p-12 text-center text-white">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Canadian Journey Today</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Browse current job openings with visa sponsorship and work permit support. 
              Immediate positions available for foreigners in various sectors.
            </p>
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-xl hover:bg-blue-50 transition-all duration-300 font-semibold text-lg shadow-xl"
            >
              Search Jobs with Visa Sponsorship
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
