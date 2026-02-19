"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function AboutUsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header Section */}
      <Topbar />
      <Header />   
      <Navbar />
      
      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-6 md:py-8 shadow-md">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide mb-2">
            About Us
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Arts, Commerce and Science College, Nagthane
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 md:py-10">
          
        {/* Introduction Section */}
        <section className="mb-8 md:mb-10">
          <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-gray-900">Introduction</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
                Arts, Commerce and Science College, Nagthane, stands as a beacon of academic excellence and holistic education in the region. Established with a vision to provide quality higher education, the college has been committed to nurturing young minds and preparing them for a successful future.
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
                Our institution offers a comprehensive range of programs in Arts, Commerce, and Science streams, catering to the diverse academic interests and career aspirations of students. With state-of-the-art infrastructure, experienced faculty, and a student-centric approach, we strive to create an environment that fosters learning, innovation, and personal growth.
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                The college is recognized for its commitment to academic excellence, research, and community engagement. We take pride in our NAAC accreditation and continuously work towards enhancing the quality of education and student experience.
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="mb-8 md:mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Vision Card */}
            <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8 transition-all duration-500 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] p-2 rounded-lg">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="text-lg md:text-xl font-bold text-gray-900">Vision</h2>
              </div>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                To be a premier institution of higher education that empowers students with knowledge, skills, and values to excel in their chosen fields and contribute meaningfully to society. We envision creating a learning environment that promotes academic excellence, innovation, and holistic development.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8 transition-all duration-500 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-lg md:text-xl font-bold text-gray-900">Mission</h2>
              </div>
              <ul className="text-gray-700 text-sm md:text-base leading-relaxed space-y-3">
                <li className="flex items-start">
                  <span className="text-[#0097B2] mr-2 font-bold">•</span>
                  <span>To provide quality education in Arts, Commerce, and Science streams with a focus on academic excellence and practical application.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0097B2] mr-2 font-bold">•</span>
                  <span>To foster critical thinking, creativity, and innovation among students through modern teaching methodologies.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0097B2] mr-2 font-bold">•</span>
                  <span>To develop well-rounded individuals with strong ethical values and social responsibility.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0097B2] mr-2 font-bold">•</span>
                  <span>To promote research, innovation, and community engagement for sustainable development.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="mb-8 md:mb-10">
          <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-gray-900">Core Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Excellence", desc: "Pursuing the highest standards in academics, research, and student development" },
                { title: "Integrity", desc: "Maintaining ethical standards and transparency in all our endeavors" },
                { title: "Innovation", desc: "Embracing new ideas and technologies to enhance learning experiences" },
                { title: "Inclusivity", desc: "Providing equal opportunities for all students regardless of background" },
                { title: "Respect", desc: "Fostering a culture of mutual respect and understanding" },
                { title: "Service", desc: "Contributing to the community and society through education and outreach" }
              ].map((value, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-5 rounded-lg border border-gray-200 hover:shadow-md transition-all duration-300">
                  <h3 className="text-base md:text-lg font-bold text-[#0097B2] mb-2">{value.title}</h3>
                  <p className="text-gray-700 text-sm md:text-base">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="mb-8 md:mb-10">
          <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] p-2 rounded-lg">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-gray-900">Key Features</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { 
                  icon: "📚", 
                  title: "Academic Excellence", 
                  desc: "Well-structured curriculum with experienced faculty and modern teaching methods" 
                },
                { 
                  icon: "🏆", 
                  title: "NAAC Accredited", 
                  desc: "Recognized with NAAC Grade &apos;A+&apos; accreditation with CGPA 3.42" 
                },
                { 
                  icon: "🔬", 
                  title: "Modern Infrastructure", 
                  desc: "State-of-the-art laboratories, library, and facilities for enhanced learning" 
                },
                { 
                  icon: "👥", 
                  title: "Student Support", 
                  desc: "Comprehensive support services including counseling, career guidance, and placement assistance" 
                },
                { 
                  icon: "🌐", 
                  title: "Digital Resources", 
                  desc: "Access to extensive digital library and e-learning resources" 
                },
                { 
                  icon: "🎯", 
                  title: "Research Opportunities", 
                  desc: "Encouraging research activities and publication in reputed journals" 
                }
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-300">
                  <div className="text-3xl sm:text-4xl flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-700 text-sm md:text-base">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="mb-8 md:mb-10">
          <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-gray-900">Achievements & Recognition</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-[#E6F3FF] to-white rounded-lg border-l-4 border-[#0097B2]">
                <div className="bg-[#0097B2] text-white p-2 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">NAAC Grade &apos;A+&apos; Accreditation</h3>
                  <p className="text-gray-700 text-sm md:text-base">
                    Achieved NAAC Grade &apos;A+&apos; with CGPA 3.42, reflecting our commitment to quality education and continuous improvement.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-[#FFF5E6] to-white rounded-lg border-l-4 border-[#FFAE50]">
                <div className="bg-[#FFAE50] text-white p-2 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">Academic Excellence</h3>
                  <p className="text-gray-700 text-sm md:text-base">Consistently high academic performance with excellent results in university examinations and competitive exams.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-[#E6F3FF] to-white rounded-lg border-l-4 border-[#0097B2]">
                <div className="bg-[#0097B2] text-white p-2 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">Placement Success</h3>
                  <p className="text-gray-700 text-sm md:text-base">Strong placement record with 95% success rate in student placement drives, connecting students with leading organizations.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-[#FFF5E6] to-white rounded-lg border-l-4 border-[#FFAE50]">
                <div className="bg-[#FFAE50] text-white p-2 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">Research &amp; Publications</h3>
                  <p className="text-gray-700 text-sm md:text-base">Faculty members actively engaged in research with publications in international journals and presentations at conferences.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section>
          <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 lg:p-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-gray-900">Contact Information</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-[#0097B2] text-white p-2 rounded-lg flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-700 text-sm md:text-base">Arts, Commerce and Science College<br />Nagthane, Maharashtra, India</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-[#0097B2] text-white p-2 rounded-lg flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-700 text-sm md:text-base">02162-265077</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-[#0097B2] text-white p-2 rounded-lg flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-700 text-sm md:text-base">acc_nagthane@yahoo.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-[#0097B2] text-white p-2 rounded-lg flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Office Hours</h3>
                    <p className="text-gray-700 text-sm md:text-base">Monday - Friday: 9:00 AM - 5:00 PM<br />Saturday: 9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}
