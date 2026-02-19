"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  FiAward,
  FiBookOpen,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiClipboard,
  FiDownloadCloud,
  FiExternalLink,
  FiFileText,
  FiImage,
  FiLink,
  FiMenu,
  FiUsers,
  FiX,
} from "react-icons/fi";

export default function EconomicsDepartmentPage() {
  const sections = [
    "About Department",
    "Faculty",
    "Achievements",
    "Syllabus",
    "Certificate Courses",
    "Study Material",
    "MoU & Collaboration",
    "Photo Gallery",
    "Blog",
  ];

  const iconMap = {
    "About Department": <FiBookOpen size={18} />,
    Faculty: <FiUsers size={18} />,
    Achievements: <FiAward size={18} />,
    Syllabus: <FiFileText size={18} />,
    "Certificate Courses": <FiClipboard size={18} />,
    "Study Material": <FiDownloadCloud size={18} />,
    "MoU & Collaboration": <FiLink size={18} />,
    "Photo Gallery": <FiImage size={18} />,
    Blog: <FiExternalLink size={18} />,
  };

  const [activeSection, setActiveSection] = useState("About Department");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  /* SLIDER */
  const sliderImages = [
    { src: "/aboutsection/1.jpg", caption: "Economics Department Activities" },
    { src: "/aboutsection/2.jpg", caption: "Seminar – Economic Awareness" },
    { src: "/aboutsection/3.jpg", caption: "Workshop – Budget Analysis" },
  ];

  const [slide, setSlide] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    sliderRef.current = setInterval(() => {
      setSlide((s) => (s + 1) % sliderImages.length);
    }, 4500);
    return () => {
      if (sliderRef.current) {
        clearInterval(sliderRef.current);
      }
    };
  }, [sliderImages.length]);

  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e) => (touchStartX = e.changedTouches[0].screenX);
  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) setSlide((s) => (s + 1) % sliderImages.length);
    if (touchEndX - touchStartX > 50)
      setSlide((s) => (s === 0 ? sliderImages.length - 1 : s - 1));
  };

  /* GALLERY */
  const galleryImages = [
    "/aboutsection/gallery1.jpg",
    "/aboutsection/gallery2.jpg",
    "/aboutsection/gallery3.jpg",
  ];

  const [modal, setModal] = useState({ open: false, index: 0 });

  const openModal = (i) => setModal({ open: true, index: i });
  const closeModal = () => setModal({ open: false, index: 0 });
  const nextModal = () =>
    setModal((m) => ({ ...m, index: (m.index + 1) % galleryImages.length }));
  const prevModal = () =>
    setModal((m) => ({
      ...m,
      index: m.index === 0 ? galleryImages.length - 1 : m.index - 1,
    }));

  /* DATA */
  const deptInfo = [
    { label: "Establishment", value: "2002" },
    { label: "Teaching Posts", value: "04" },
    { label: "Posts Filled", value: "03" },
    { label: "Department Workload", value: "56" },
  ];

  const faculty = [
    {
      name: "Dr. Jagannath Shamrao Patil",
      qualification: "M.A., B.Ed., M.Phil., Ph.D.",
      designation: "Head, Principal",
      img: "/faculty/patil.jpg",
    },
    {
      name: "Mr. Rajaram Maruti Kamble",
      qualification: "M.A., NET, Ph.D. (Pursuing)",
      designation: "Assistant Professor",
      img: "/faculty/kamble.jpg",
    },
    {
      name: "Ms. Jaymala Arjun Uthale",
      qualification: "M.A., NET, Ph.D. (Pursuing)",
      designation: "Assistant Professor",
      img: "/faculty/jaymala.jpg",
    },
    {
      name: "Mr. Randhir Hindurao Shilewant",
      qualification: "M.A., NET",
      designation: "Assistant Professor",
      img: "/faculty/randhir.jpg",
    },
  ];

  const achievements = [
    { year: "2024", text: "State Level Economics Research Seminar" },
    { year: "2023", text: "Best Social Science Department Award" },
    { year: "2022", text: "15+ Research Papers Published" },
  ];

  const syllabus = [
    { title: "Semester I", items: ["Microeconomics", "Indian Economy", "Public Finance"] },
    { title: "Semester II", items: ["Macroeconomics", "Econometrics", "Development Economics"] },
  ];

  const courses = [
    { title: "Certificate Course in Applied Economics", duration: "6 Months" },
    { title: "Basic Financial Literacy Program", duration: "3 Months" },
  ];

  const materials = [
    { name: "Economic Concepts Notes (PDF)", href: "#" },
    { name: "Indian Economy Study Material", href: "#" },
  ];

  const mous = [
    { partner: "Economic Development Board", purpose: "Research & Field Projects", status: "Active" },
    { partner: "Local Financial Clubs", purpose: "Workshops & Internships", status: "Signed" },
  ];

  /* UI COMPONENTS */
  const SectionTitle = ({ icon, title, sub }) => (
    <div className="mb-6 w-full">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#234E70] text-white shadow-lg shadow-[#234E70]/30">
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#234E70]">{title}</h2>
          {sub && <p className="text-gray-600 text-sm mt-1">{sub}</p>}
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#0097B2]/60 via-[#234E70]/40 to-[#B6862C]/40 mt-3 rounded-full"></div>
    </div>
  );

  const Card = ({ children }) => (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300 p-5 w-full">
      {children}
    </div>
  );

  /* SECTIONS */

  const renderAbout = () => (
    <div className="w-full">
      <SectionTitle
        icon={<FiBookOpen />}
        title="About Department"
        sub="Economics • Analysis • Growth"
      />

      <div
        className="relative rounded-2xl overflow-hidden shadow-xl mb-6 w-full h-64 md:h-80"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={sliderImages[slide].src}
          alt={sliderImages[slide].caption}
          fill
          className="object-cover"
        />
        <div className="absolute bottom-4 left-6 bg-white/85 backdrop-blur px-4 py-2 rounded-lg shadow text-[#234E70] font-semibold text-sm">
          {sliderImages[slide].caption}
        </div>
      </div>

      <Card>
        <p className="text-gray-700 leading-relaxed">
          The Department of Economics focuses on developing analytical thinking, understanding of
          global &amp; national markets, economic research, financial literacy, and policy-making
          awareness among students.
        </p>
      </Card>

      {/* Department Info Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {deptInfo.map((info, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 shadow border text-center hover:shadow-lg transition"
          >
            <div className="text-2xl font-bold text-[#0097B2]">{info.value}</div>
            <div className="text-sm text-gray-600 mt-1">{info.label}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFaculty = () => (
    <div className="w-full">
      <SectionTitle icon={<FiUsers />} title="Faculty" sub="Experienced Educators" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {faculty.map((f, i) => (
          <Card key={i}>
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#234E70]/20 shadow-md mb-4 relative">
                <Image
                  src={f.img || "/faculty/default.jpg"}
                  alt={f.name}
                  width={112}
                  height={112}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-lg font-bold text-[#234E70]">{f.name}</h3>

              <p className="text-[#B6862C] font-semibold">{f.designation}</p>

              <p className="text-sm text-gray-600 mt-2">{f.qualification}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div className="w-full">
      <SectionTitle icon={<FiAward />} title="Achievements" sub="Department Milestones" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {achievements.map((a, i) => (
          <Card key={i}>
            <div className="text-[#0097B2] font-semibold">{a.year}</div>
            <div className="text-[#234E70] font-bold mt-1">{a.text}</div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSyllabus = () => (
    <div className="w-full">
      <SectionTitle icon={<FiFileText />} title="Syllabus" sub="Course Structure" />
      <div className="space-y-4">
        {syllabus.map((s, i) => (
          <Card key={i}>
            <h4 className="font-bold text-[#234E70]">{s.title}</h4>
            <ul className="list-disc ml-5 mt-2 text-gray-700">
              {s.items.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="w-full">
      <SectionTitle icon={<FiClipboard />} title="Certificate Courses" sub="Skill-Based Programs" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {courses.map((c, i) => (
          <Card key={i}>
            <h4 className="font-bold text-[#234E70]">{c.title}</h4>
            <p className="text-gray-700 mt-2">Duration: {c.duration}</p>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderMaterials = () => (
    <div className="w-full">
      <SectionTitle icon={<FiDownloadCloud />} title="Study Material" sub="Download Resources" />
      <div className="space-y-4">
        {materials.map((m, i) => (
          <Card key={i}>
            <h4 className="font-semibold text-[#234E70]">{m.name}</h4>
            <a
              href={m.href}
              className="inline-block mt-3 px-4 py-2 rounded-md bg-[#234E70] text-white text-sm"
            >
              Download
            </a>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderMou = () => (
    <div className="w-full">
      <SectionTitle icon={<FiLink />} title="MoU & Collaboration" sub="Partner Institutions" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {mous.map((m, i) => (
          <Card key={i}>
            <h4 className="font-bold text-[#234E70]">{m.partner}</h4>
            <p className="text-gray-700">{m.purpose}</p>
            <p className="text-[#0097B2] font-bold mt-2">{m.status}</p>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderGallery = () => (
    <div className="w-full">
      <SectionTitle icon={<FiImage />} title="Photo Gallery" sub="Activities & Events" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
        {galleryImages.map((img, i) => (
          <div
            key={i}
            onClick={() => openModal(i)}
            className="overflow-hidden rounded-xl shadow-lg cursor-pointer relative h-40"
          >
            <Image
              src={img}
              alt={`Economics department gallery image ${i + 1}`}
              width={400}
              height={240}
              className="w-full h-full object-cover hover:scale-110 transition"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderBlog = () => (
    <div className="w-full">
      <SectionTitle icon={<FiExternalLink />} title="Blog" sub="Latest Updates" />
      <Card>
        <p className="text-gray-700">
          Visit our department blog for recent activities, discussions, and academic updates.
        </p>
        <a
          href="http://accneco2022.blogspot.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-4 px-5 py-2 rounded-md bg-[#0097B2] text-white"
        >
          Open Blog
        </a>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "About Department":
        return renderAbout();
      case "Faculty":
        return renderFaculty();
      case "Achievements":
        return renderAchievements();
      case "Syllabus":
        return renderSyllabus();
      case "Certificate Courses":
        return renderCourses();
      case "Study Material":
        return renderMaterials();
      case "MoU & Collaboration":
        return renderMou();
      case "Photo Gallery":
        return renderGallery();
      case "Blog":
        return renderBlog();
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col w-full overflow-x-hidden">
      <Topbar />
      <Header />
      <Navbar />

      <section className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-8 shadow-lg text-center w-full">
        <h1 className="text-2xl md:text-3xl font-bold">Department of Economics</h1>
        <p className="text-white/80 mt-1">Economics • Development • Analysis</p>
      </section>

      <div className="bg-gray-100 py-3 text-sm text-gray-600 text-center shadow-sm w-full">
        <Link href="/" className="hover:text-[#0097B2]">
          Home
        </Link>{" "}
        /<span className="mx-1">Departments</span> /
        <span className="text-[#234E70] font-semibold">Economics</span>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
        {/* SIDEBAR */}
        <aside className="col-span-12 md:col-span-3">
          <div className="md:hidden mb-3">
            <button
              onClick={() => setMobileSidebarOpen((s) => !s)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-gradient-to-b from-[#EFFFFF] to-[#E6FAFF] border shadow"
            >
              <div className="flex items-center gap-3">
                <FiMenu />
                <span className="font-medium">Menu</span>
              </div>
              <FiChevronDown
                className={`${mobileSidebarOpen ? "rotate-180" : "rotate-0"} transition`}
              />
            </button>
          </div>

          {/* Sidebar Content */}
          <div
            className={`rounded-xl p-2 md:p-4 shadow-md border bg-gradient-to-b from-[#EFFFFF] to-[#E6FAFF] overflow-hidden transition-[max-height] duration-300 ${
              mobileSidebarOpen ? "max-h-[1000px]" : "max-h-0 md:max-h-[1000px]"
            }`}
          >
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setActiveSection(s);
                  setModal({ open: false, index: 0 });
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-left transition ${
                  activeSection === s
                    ? "bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white shadow"
                    : "text-gray-700 hover:bg-white/70"
                }`}
              >
                {iconMap[s]}
                <span className="font-medium text-sm">{s}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="col-span-12 md:col-span-9 relative">
          <div className="bg-white rounded-2xl shadow-xl p-6 border relative min-h-[520px]">
            {renderContent()}

            {/* MODAL */}
            {modal.open && (
              <div className="absolute inset-0 flex items-start justify-center p-4 z-20">
                <div className="bg-white max-w-lg w-full rounded-xl shadow-2xl p-4 mt-6 relative">
                  <button
                    onClick={closeModal}
                    className="absolute top-3 right-3 text-gray-600 hover:text-black"
                  >
                    <FiX size={22} />
                  </button>

                  <div className="w-full h-72 relative">
                    <Image
                      src={galleryImages[modal.index]}
                      alt={`Economics department gallery enlarged image ${
                        modal.index + 1
                      }`}
                      width={800}
                      height={450}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>

                  <div className="flex justify-between mt-4">
                    <button
                      onClick={prevModal}
                      className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      <FiChevronLeft />
                    </button>

                    <button
                      onClick={nextModal}
                      className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      <FiChevronRight />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </section>

      <Footer />
    </div>
  );
}
