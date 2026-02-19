"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import { useMemo, useState } from "react";

const sections = [
  {
    id: "college-address",
    name: "College Address",
    description: "Campus contact details & location",
    route: "/CONTACT-US/College Address",
  },
  {
    id: "principal-address",
    name: "Principal Address",
    description: "Principal office information",
    route: "/CONTACT-US/Principal Address",
  },
  {
    id: "hods",
    name: "HoDs",
    description: "Department heads directory",
    route: "/CONTACT-US/HoDs",
  },
  {
    id: "teaching-staff",
    name: "Teaching Staff",
    description: "Faculty contact details",
    route: "/CONTACT-US/Teaching Staff",
  },
  {
    id: "non-teaching-staff",
    name: "Non-teaching Staff",
    description: "Administrative & support staff",
    route: "/CONTACT-US/Non-teaching-Staff",
  },
];

const collegeAddressDetails = {
  institution: "Shri Swami Vivekanand Shikshan Sanstha, Kolhapur’s",
  college: "Arts, Commerce and Science College, Nagthane",
  address: "At Post : Nagthane Tal & Dist : Satara – 415 519.",
  phone: "(02162) 295928, 265077",
  email: "acc_nagthane@yahoo.com | iqac.accnagthane@gmail.com",
  website: "https://www.accnagthane.in",
};

const principalDetails = {
  name: "Captain Dr. Mahesh Gaikwad",
  designation: "In-charge Principal",
  college: "Arts, Commerce and Science College, Nagthane",
  address: "At Post : Nagthane Tal & Dist : Satara\n415 519",
  contact: "8208835510",
  landline: "(02162) 265077",
  emails: ["acc_nagthane@yahoo.com", "maheshgaikwadsatara@gmail.com"],
};

const hodsData = [
  {
    name: "Captain Dr. Mahesh Gaikwad",
    department: "Marathi",
    email: "maheshgaikwadsatara@gmail.com",
    phone: "8208835510",
  },
  {
    name: "Mr. S. K. Atar",
    department: "Hindi",
    email: "shaukatatar@gmail.com",
    phone: "8806527758",
  },
  {
    name: "Dr. S. S. Patil",
    department: "English",
    email: "patilsuresh1980@gmail.com",
    phone: "8275257377",
  },
  {
    name: "Dr. R. M. Kamble",
    department: "Economics",
    email: "jspatil1957@gmail.com",
    phone: "9423261796",
  },
  {
    name: "Dr. A. D. Jadhav",
    department: "History",
    email: "jadhavajitkumar@gmail.com",
    phone: "9922821726",
  },
  {
    name: "Dr. N. M. Chobe",
    department: "Pol. Science",
    email: "nagehschobeimp@gmail.com",
    phone: "8888443873",
  },
  {
    name: "Mr. A. D. Jaibhaye",
    department: "Sociology",
    email: "santoshniklakhe77@gmail.com",
    phone: "9860227196",
  },
  {
    name: "Dr. S. K. Lokhande",
    department: "Commerce",
    email: "sanlokhande87@gmail.com",
    phone: "9881421224",
  },
  {
    name: "Mrs. A. A. Deshmukh",
    department: "Science",
    email: "abhiganesh1212@gmail.com",
    phone: "9922055936",
  },
];

const teachingStaffData = [
  { name: "Dr. Mahesh N. Gaikwad", department: "Marathi", email: "maheshgaikwadsatara@gmail.com", phone: "8208835510" },
  { name: "Dr. A. D. Jadhav", department: "History", email: "jadhavajitkumar@gmail.com", phone: "9922821726" },
  { name: "Mr. A. D. Jaibhaye", department: "Sociology", email: "jaibhaye.abhay@gmail.com", phone: "9923575501" },
  { name: "Dr. R. M. Kamble", department: "Economics", email: "rajaramkamble6@gmail.com", phone: "7507309650" },
  { name: "Mr. S. K. Atar", department: "Hindi", email: "shaukatatar@gmail.com", phone: "8806527758" },
  { name: "Dr. G. D. Gabhale", department: "Hindi", email: "ganeshgabhale101@gmail.com", phone: "7972709519 / 8805170687" },
  { name: "Dr. S. D. Pawar", department: "History", email: "pawarsd35@gmail.com", phone: "9890764337 / 7773937402" },
  { name: "Dr. S. K. Lokhande", department: "Commerce", email: "sanlokhande87@gmail.com", phone: "9881421224" },
  { name: "Mr. N. M. Chobe", department: "Political Science", email: "nageshchobeimp@gmail.com", phone: "8888443873 / 7020919400" },
  { name: "Mr. S. B. Nilakhe", department: "Sociology", email: "santoshnihalkhe77@gmail.com", phone: "9860227196 / 7218373019" },
  { name: "Mr. Vijay P. Yadav", department: "Library Science", email: "vijayyadav99@gmail.com", phone: "9049546777" },
  { name: "Ms. J. A. Uthale", department: "Economics", email: "uthalejaymala14@gmail.com", phone: "9552875856" },
  { name: "Dr. S. S. Patil", department: "English", email: "patilsuresh1980@gmail.com", phone: "8275257377 / 9834663413" },
  { name: "Dr. L. B. Dodmani", department: "Physical Education", email: "laxmandodmani@gmail.com", phone: "9421215519" },
  { name: "Mr. B. N. Bichitkar", department: "Political Science", email: "bhalchandrabnb@gmail.com", phone: "9960959702" },
  { name: "Mr. R. H. Shilewant", department: "Economics", email: "randhir8698@gmail.com", phone: "9975663936" },
  { name: "Mr. S. N. Bagal", department: "Political Science", email: "sanjaybagal902@gmail.com", phone: "9422005235" },
  { name: "Mrs. K. B. Kolpe", department: "Commerce", email: "kishorikolpe25@gmail.com", phone: "9890067848" },
  { name: "Mr. A. G. Gadekar", department: "English", email: "ashokgadekar91@gmail.com", phone: "9665730406" },
  { name: "Ms. S. K. Kalbhushan", department: "Marathi", email: "smitakalbhushan@gmail.com", phone: "9922817450" },
  { name: "Mrs. S. N. Chobe", department: "English", email: "shailasurve1212@gmail.com", phone: "9405607430 / 9834557391" },
  { name: "Mr. R. D. Sankpal", department: "Economics", email: "raghunathsankpal7698@gmail.com", phone: "9420693645 / 9850952203" },
  { name: "Mr. K. A. Suryawanshi", department: "Commerce", email: "kuldeep.a.suryawanshi@gmail.com", phone: "9657370088 / 9422095117" },
  { name: "Mrs. S. S. Salawadagi", department: "Marathi", email: "shital.salawadagi@gmail.com", phone: "7420958057" },
  { name: "Dr. S. S. Sondage", department: "Geography", email: "santoshsondge2012@gmail.com", phone: "9049887455" },
  { name: "Mrs. M. B. Sutar", department: "English", email: "Manishasutar612@gmail.com", phone: "9518784793" },
  { name: "Mrs. A. A. Deshmukh", department: "Physics", email: "abhiganesh1212@gmail.com", phone: "9922055936" },
  { name: "Ms. P. K. Kadam", department: "Botany", email: "poojakkadam11@gmail.com", phone: "9970078163" },
  { name: "Ms. S. S. Jadhav", department: "Zoology", email: "sunitajadhav572@gmail.com", phone: "9307209941 / 8888986104" },
  { name: "Ms. A. V. Taware", department: "Chemistry", email: "tawareachal20@gmail.com", phone: "8669098475" },
  { name: "Mrs. M. T. Deshmukh", department: "Microbiology", email: "madhurinikam420@gmail.com", phone: "7387654061" },
  { name: "Mr. P. C. Bhujbal", department: "Statistics", email: "prashantbhuj16@gmail.com", phone: "7387179604" },
  { name: "Ms. S. S. Patil", department: "Chemistry", email: "sandhyapatil26882@gmail.com", phone: "7820848454" },
];

const nonTeachingStaffData = [
  { name: "Mrs. S. M. More", designation: "Office Superintendent", email: "moresavita1997@gmail.com", phone: "9834521309" },
  { name: "Mr. R. N. Dubal", designation: "Head Clerk", email: "rndubal9@gmail.com", phone: "7620989071" },
  { name: "Mr. T. S. Mohite", designation: "Junior Clerk", email: "mohitetukaram7@gmail.com", phone: "9767549722" },
  { name: "Mr. V. B. Dalavi", designation: "Library Attendant", email: "dalvivijay1970@gmail.com", phone: "9922199541" },
  { name: "Mr. S. S. Jadhav", designation: "Library Attendant", email: "santoshjadhav3145@gmail.com", phone: "9860623145" },
  { name: "Mr. P. B. Sawant", designation: "Peon", email: "prashantsawantpb88@gmail.com", phone: "9765154518" },
  { name: "Mr. D. G. Ambekar", designation: "Peon", email: "dattuambekar71@gmail.com", phone: "7350049778" },
];

export default function ContactUsPage() {
  const [activeSectionId, setActiveSectionId] = useState(sections[0].id);

  const activeSection = useMemo(
    () => sections.find((section) => section.id === activeSectionId) ?? sections[0],
    [activeSectionId]
  );

  const renderSectionContent = () => {
    if (activeSectionId === "college-address") {
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#0097B2]/20 shadow-sm p-5 md:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-[#234E70]">
                  Address & Contact Details
                </h3>
                <p className="text-sm text-gray-600">
                  Direct lines to reach the campus administration office
                </p>
              </div>
              <Link
                href="tel:02162295928"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow hover:shadow-lg transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Call Office
              </Link>
            </div>

            <div className="mt-5 grid gap-4 text-sm text-gray-700">
              <div>
                <p className="uppercase text-[11px] tracking-[0.25em] text-[#0097B2] font-semibold">Institution</p>
                <p className="text-base font-semibold text-[#234E70]">{collegeAddressDetails.institution}</p>
              </div>
              <div>
                <p className="uppercase text-[11px] tracking-[0.25em] text-[#0097B2] font-semibold">College</p>
                <p className="text-lg md:text-xl font-bold text-[#234E70]">{collegeAddressDetails.college}</p>
              </div>
              <div>
                <p className="uppercase text-[11px] tracking-[0.25em] text-[#0097B2] font-semibold">Address</p>
                <p>{collegeAddressDetails.address}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#0097B2]/20 bg-[#E6F3FF] p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#0097B2] font-semibold mb-1">Phone Numbers</p>
                  <p className="font-semibold text-[#234E70]">{collegeAddressDetails.phone}</p>
                </div>
                <div className="rounded-xl border border-[#0097B2]/20 bg-[#FFFAF2] p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B6862C] font-semibold mb-1">Email</p>
                  <p className="font-semibold text-[#234E70]">{collegeAddressDetails.email}</p>
                </div>
              </div>
              <div className="rounded-xl border border-[#0097B2]/20 bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B6862C] font-semibold mb-1">Website</p>
                <Link
                  href={collegeAddressDetails.website}
                  target="_blank"
                  className="text-[#0097B2] font-semibold hover:underline"
                >
                  {collegeAddressDetails.website}
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/40 shadow-lg h-[250px] md:h-[320px]">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                collegeAddressDetails.college + ", " + collegeAddressDetails.address
              )}&z=15&output=embed`}
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      );
    }

    if (activeSectionId === "principal-address") {
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#0097B2]/20 shadow-sm p-5 md:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#0097B2] font-semibold">
                  Principal Address
                </p>
                <h3 className="text-2xl font-bold text-[#234E70] mt-1">{principalDetails.name}</h3>
                <p className="text-sm text-gray-600">{principalDetails.designation}</p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`tel:${principalDetails.contact}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow hover:shadow-lg transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Call
                </Link>
                <Link
                  href={`mailto:${principalDetails.emails[0]}`}
                  className="inline-flex items-center gap-2 border border-[#0097B2] text-[#0097B2] text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#0097B2]/10 transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12H8m0 0l4-4m-4 4l4 4"
                    />
                  </svg>
                  Email
                </Link>
              </div>
            </div>

            <div className="mt-5 grid gap-4 text-sm text-gray-700">
              <div>
                <p className="uppercase text-[11px] tracking-[0.25em] text-[#0097B2] font-semibold">College</p>
                <p className="text-base font-semibold text-[#234E70]">{principalDetails.college}</p>
              </div>
              <div>
                <p className="uppercase text-[11px] tracking-[0.25em] text-[#0097B2] font-semibold">Address</p>
                <p className="whitespace-pre-line">{principalDetails.address}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#0097B2]/20 bg-[#E6F3FF] p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#0097B2] font-semibold mb-1">
                    Contact
                  </p>
                  <p className="font-semibold text-[#234E70]">{principalDetails.contact}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Phone Numbers:{" "}
                    <span className="font-semibold text-[#234E70]">{principalDetails.landline}</span>
                  </p>
                </div>
                <div className="rounded-xl border border-[#0097B2]/20 bg-[#FFFAF2] p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B6862C] font-semibold mb-1">Email</p>
                  <div className="space-y-1">
                    {principalDetails.emails.map((email) => (
                      <Link
                        key={email}
                        href={`mailto:${email}`}
                        className="font-semibold text-[#234E70] block hover:text-[#0097B2]"
                      >
                        {email}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeSectionId === "hods") {
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow border border-[#0097B2]/20">
            <div className="p-5 md:p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#0097B2] font-semibold">
                  Head of Departments Contact
                </p>
                <h3 className="text-2xl font-bold text-[#234E70] mt-1">Heads of Departments</h3>
                <p className="text-sm text-gray-600">
                  Direct contact details of all department heads for quick coordination
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 bg-[#E6F3FF] px-4 py-2 rounded-xl">
                <svg className="w-4 h-4 text-[#0097B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h18M3 12h18M3 19h18" />
                </svg>
                {hodsData.length} Departments
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 font-semibold">Sr. No.</th>
                    <th className="px-4 py-3 font-semibold">Name of the HoD</th>
                    <th className="px-4 py-3 font-semibold">Department</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Mobile</th>
                  </tr>
                </thead>
                <tbody>
                  {hodsData.map((hod, index) => (
                    <tr
                      key={hod.email}
                      className={`border-b border-gray-100 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-[#0097B2]/5 transition-colors`}
                    >
                      <td className="px-4 py-3 font-semibold text-[#234E70]">{index + 1}.</td>
                      <td className="px-4 py-3 text-[#234E70] font-medium">{hod.name}</td>
                      <td className="px-4 py-3 text-gray-700">{hod.department}</td>
                      <td className="px-4 py-3">
                        <Link
                          href={`mailto:${hod.email}`}
                          className="text-[#0097B2] hover:text-[#234E70] font-semibold break-all"
                        >
                          {hod.email}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`tel:${hod.phone}`}
                          className="text-[#234E70] font-semibold hover:text-[#0097B2]"
                        >
                          {hod.phone}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (activeSectionId === "teaching-staff") {
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow border border-[#0097B2]/20">
            <div className="p-5 md:p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#0097B2] font-semibold">
                  Teaching Staff Contact
                </p>
                <h3 className="text-2xl font-bold text-[#234E70] mt-1">Teaching Staff</h3>
                <p className="text-sm text-gray-600">
                  Complete faculty directory with department, email, and mobile numbers
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 bg-[#FFFAF2] px-4 py-2 rounded-xl">
                <svg className="w-4 h-4 text-[#B6862C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h18M3 12h18M3 19h18" />
                </svg>
                {teachingStaffData.length} Members
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 font-semibold">Sr. No.</th>
                    <th className="px-4 py-3 font-semibold">Name of the Teacher</th>
                    <th className="px-4 py-3 font-semibold">Department</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Mobile</th>
                  </tr>
                </thead>
                <tbody>
                  {teachingStaffData.map((teacher, index) => (
                    <tr
                      key={`${teacher.email}-${index}`}
                      className={`border-b border-gray-100 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-[#0097B2]/5 transition-colors`}
                    >
                      <td className="px-4 py-3 font-semibold text-[#234E70]">{index + 1}.</td>
                      <td className="px-4 py-3 text-[#234E70] font-medium">{teacher.name}</td>
                      <td className="px-4 py-3 text-gray-700">{teacher.department}</td>
                      <td className="px-4 py-3">
                        <Link
                          href={`mailto:${teacher.email}`}
                          className="text-[#0097B2] hover:text-[#234E70] font-semibold break-all"
                        >
                          {teacher.email}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`tel:${teacher.phone.replace(/[^0-9+]/g, "")}`}
                          className="text-[#234E70] font-semibold hover:text-[#0097B2]"
                        >
                          {teacher.phone}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (activeSectionId === "non-teaching-staff") {
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow border border-[#0097B2]/20">
            <div className="p-5 md:p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#0097B2] font-semibold">
                  Non-teaching Staff Contact
                </p>
                <h3 className="text-2xl font-bold text-[#234E70] mt-1">Non Teaching Staff</h3>
                <p className="text-sm text-gray-600">
                  Administrative and support staff contacts for assistance
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 bg-[#E6F3FF] px-4 py-2 rounded-xl">
                <svg className="w-4 h-4 text-[#0097B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h18M3 12h18M3 19h18" />
                </svg>
                {nonTeachingStaffData.length} Staff
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 font-semibold">Sr. No.</th>
                    <th className="px-4 py-3 font-semibold">Name of the Staff</th>
                    <th className="px-4 py-3 font-semibold">Designation</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {nonTeachingStaffData.map((staff, index) => (
                    <tr
                      key={`${staff.email}-${index}`}
                      className={`border-b border-gray-100 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-[#0097B2]/5 transition-colors`}
                    >
                      <td className="px-4 py-3 font-semibold text-[#234E70]">{index + 1}.</td>
                      <td className="px-4 py-3 text-[#234E70] font-medium">{staff.name}</td>
                      <td className="px-4 py-3 text-gray-700">{staff.designation}</td>
                      <td className="px-4 py-3">
                        <Link
                          href={`mailto:${staff.email}`}
                          className="text-[#0097B2] hover:text-[#234E70] font-semibold break-all"
                        >
                          {staff.email}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`tel:${staff.phone}`}
                          className="text-[#234E70] font-semibold hover:text-[#0097B2]"
                        >
                          {staff.phone}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4 text-sm md:text-base text-gray-600">
        <p>
          Detailed contact information for{" "}
          <span className="font-semibold text-[#234E70]">{activeSection.name}</span>{" "}
          is available on its dedicated page.
        </p>
        <Link
          href={activeSection.route}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0097B2] hover:text-[#234E70]"
        >
          Visit {activeSection.name} page
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      <section className="relative bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-6 md:py-8 shadow-md">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs uppercase tracking-[0.4em] text-white/80 font-semibold">Get In Touch</p>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide">Contact Us</h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Reach out to the right office quickly using the sidebar navigation
          </p>
        </div>
      </section>

      <div className="bg-gray-100 py-3 px-6 text-sm text-gray-600 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium"
          >
            Home
          </Link>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Contact Us</span>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 flex-1 w-full">
        <div className="rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2] bg-gradient-to-br from-white via-white to-[#FFAE50]/15">
          <div className="text-center space-y-3 md:space-y-4">
            <p className="text-xs md:text-sm text-gray-600 italic font-light">
              &quot;Education for Knowledge, Science and Refined Culture&quot; - Shikshanmaharshi
              Dr. Bapuji Salunkhe
            </p>
            <p className="text-sm md:text-base text-gray-700 font-medium">
              Shri Swami Vivekanand Shikshan Sanstha, Kolhapur
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-[#234E70]">
              Arts, Commerce and Science College, Nagthane
            </h2>
            <p className="text-xs md:text-sm text-gray-600">Tal. & Dist. Satara - 415 519</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 border-[#0097B2] flex flex-col">
              <div className="bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] text-white p-4 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold">Contact Sections</h3>
                    <p className="text-xs text-white/80">Quickly jump to any directory</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSectionId(section.id)}
                    className={`w-full text-left px-4 py-4 border-b border-gray-100 transition-all duration-200 flex items-start gap-3 ${
                      activeSectionId === section.id
                        ? "bg-gradient-to-r from-[#0097B2]/10 to-transparent border-l-4 border-[#0097B2] text-[#0097B2] font-semibold"
                        : "hover:bg-gray-50 text-gray-700 hover:text-[#0097B2]"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        activeSectionId === section.id ? "bg-[#0097B2] text-white" : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      <span className="text-xs font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{section.name}</p>
                      <p className="text-xs text-gray-500">{section.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 border-[#0097B2] flex flex-col h-full">
              <div className="bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] text-white p-4 md:p-6 flex-shrink-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">{activeSection.name}</h3>
                    <p className="text-xs md:text-sm text-white/80">{activeSection.description}</p>
                  </div>
                  <Link
                    href={activeSection.route}
                    className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-white/80 hover:text-white"
                  >
                    View dedicated page
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 md:p-6 animate-fadeIn">
                {renderSectionContent()}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
