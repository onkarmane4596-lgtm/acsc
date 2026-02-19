"use client";

import HeroSection from './HeroSection';

export default function HeroSectionExample() {
  // Example props for the slideshow
  const slideshowProps = {
    slides: [
      {
        id: 1,
        title: "Welcome to ACSC Satara",
        description: "Excellence in Education Since 2000",
        image: "/slider/1.jpg",
        link: "/about"
      },
      {
        id: 2,
        title: "NAAC Grade A+ Accredited",
        description: "Recognized for Quality Education",
        image: "/slider/2.jpg",
        link: "/accreditation"
      },
      {
        id: 3,
        title: "Modern Facilities",
        description: "State-of-the-art Infrastructure",
        image: "/slider/3.jpg",
        link: "/facilities"
      }
    ],
    autoplay: true,
    autoplayInterval: 5000,
    showDots: true,
    showArrows: true
  };

  // Example props for left sidebar (Quick Navigation)
  const leftSidebarProps = {
    // Any additional props for LeftSidebar can be passed here
  };

  // Example props for right sidebar (Important Links)
  const rightSidebarProps = {
    links: [
      {
        id: 1,
        title: "Prospectus 2024-25",
        url: "/prospectus",
        category: "Academic",
        icon: "document"
      },
      {
        id: 2,
        title: "NIRF Ranking",
        url: "/nirf",
        category: "Ranking",
        icon: "award"
      },
      {
        id: 3,
        title: "AISHE Report",
        url: "/aishe",
        category: "Report",
        icon: "chart"
      }
    ]
  };

  return (
    <HeroSection
      slideshowProps={slideshowProps}
      leftSidebarProps={leftSidebarProps}
      rightSidebarProps={rightSidebarProps}
    />
  );
}
