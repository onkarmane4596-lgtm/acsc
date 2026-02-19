import Image from "next/image";

export default function Header() {
  return (
    <div className="bg-white shadow-lg relative overflow-hidden border-b-4 border-[#FFAE50]">
      {/* Subtle Background Pattern - Matching Topbar Gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#234E70] to-[#0097B2]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Main Header Section - Mobile Optimized */}
        <div className="relative">
          {/* Mobile Layout - Optimized Design */}
          <div className="sm:hidden flex flex-col items-center px-4 pt-1 pb-0.5">
            {/* Two Images - Balanced Layout */}
            <div className="flex justify-center items-center gap-3 w-full my-2 mb-2">
              {/* Bapuji Image */}
              <div className="relative flex items-center justify-center">
                {/* Background Circles Container */}
                <div className="relative flex items-center justify-center">
                  {/* First Background Circle - Outer Layer */}
                  <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-[#234E70] to-[#0097B2] opacity-100 shadow-xl"></div>

                  {/* Second Background Circle - Middle Layer */}
                  <div className="absolute w-9 h-9 rounded-full bg-gradient-to-br from-[#FFAE50] to-[#B6862C] opacity-90 shadow-md"></div>

                  {/* Main Image Circle - Front Layer */}
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-white shadow-lg z-10">
                    <Image
                      src="/header/bapuji.png"
                      alt="Bapuji"
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                </div>
              </div>

              {/* Swami Vivekanand image */}
              <div className="relative flex items-center justify-center">
                {/* Background Circles Container */}
                <div className="relative flex items-center justify-center">
                  {/* First Background Circle - Outer Layer */}
                  <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-[#234E70] to-[#0097B2] opacity-100 shadow-xl"></div>

                  {/* Second Background Circle - Middle Layer */}
                  <div className="absolute w-9 h-9 rounded-full bg-gradient-to-br from-[#FFAE50] to-[#B6862C] opacity-90 shadow-md"></div>

                  {/* Main Image Circle - Front Layer */}
                  <div className="relative w-7 h-7 rounded-full overflow-hidden shadow-lg z-10">
                    <Image
                      src="/header/25.png"
                      alt="Swami Vivekanand"
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content - Bold and Prominent */}
            <div className="text-center w-full">
              {/* Organization Name - Mobile */}
              <div className="mb-0.5">
                <p className="text-[10px] font-regular leading-tight bg-gradient-to-r from-[#FFAE50] to-[#B6862C] bg-clip-text text-transparent">
                  ज्ञान, विज्ञान आणि सुसंस्कार यांसाठी शिक्षणप्रसार
                </p>
              </div>

              {/* Sanstha Name - Mobile */}
              <div className="mb-0.5">
                <p className="text-xs text-[#224D70] font-medium">
                  Shri Swami Vivekanand Shikshan Sanstha
                </p>
              </div>

              {/* Main College Name - Bold and Strong */}
              <h1
                className="text-lg md:text-base lg:text-lg xl:text-xl font-black mb-0.5 leading-tight"
                style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.2)" }}
              >
                <span className="font-serif text-[#224D70] block">
                  ARTS, COMMERCE AND SCIENCE COLLEGE, NAGTHANE
                </span>
              </h1>
              {/* Golden Separator Line - Mobile */}
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#FFAE50] to-[#B6862C] mx-auto mb-0.5"></div>

              {/* College Details - Mobile */}
              <div className="space-y-0 text-xs mb-1 text-[#224D70]">
                <p className="font-medium">Satara - 415 519, Maharashtra</p>
                <p className="font-medium">Recognised by BCI &amp; UGC</p>
              </div>
            </div>
          </div>

          {/* Desktop Layout - Original Structure */}
          <div className="hidden sm:flex sm:items-center sm:justify-between py-1 md:py-2 lg:py-2 px-4 md:px-6 lg:px-8">
            {/* Left Side - Bapuji Image - Desktop */}
            <div className="flex-shrink-0 relative flex items-center justify-center">
              {/* First Background Circle - Outer Layer */}
              <div className="absolute w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 rounded-full bg-gradient-to-br from-[#234E70] to-[#0097B2] opacity-100 shadow-2xl"></div>

              {/* Second Background Circle - Middle Layer */}
              <div className="absolute w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 rounded-full bg-gradient-to-br from-[#FFAE50] to-[#B6862C] opacity-90 shadow-md"></div>

              {/* Main Image Circle - Front Layer */}
              <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 rounded-full overflow-hidden border-3 border-white shadow-xl z-10">
                <Image
                  src="/header/bapuji.png"
                  alt="Bapuji"
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
            </div>

            {/* Center - Main College Information - Desktop */}
            <div className="text-center flex-1 px-4 md:px-6 lg:px-8">
              {/* Organization Name - Desktop */}
              <div className="mt-1">
                <p className="text-xs font-regular leading-tight bg-gradient-to-r from-[#FFAE50] to-[#B6862C] bg-clip-text text-transparent">
                  &quot;ज्ञान, विज्ञान आणि सुसंस्कार यांसाठी शिक्षणप्रसार&quot;-शिक्षणमहर्षी डॉ. बापूजी साळुंखे.
                </p>
              </div>

              {/* Sanstha Name - Desktop */}
              <div className="mb-0.5">
                <p className="text-xs md:text-sm text-[#224D70] font-medium">
                  Shri Swami Vivekanand Shikshan Sanstha, Kolhapur&apos;s
                </p>
              </div>

              {/* Main College Name - Desktop */}
              <h1
                className="text-sm md:text-base lg:text-xl xl:text-3xl font-black mb-0.5 leading-tight"
                style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.2)" }}
              >
                <span className="font-serif text-[#224D70] block">
                  ARTS, COMMERCE AND SCIENCE COLLEGE, NAGTHANE
                </span>
              </h1>

              {/* Golden Separator Line - Desktop */}
              <div className="w-12 md:w-16 lg:w-20 h-0.5 bg-gradient-to-r from-[#FFAE50] to-[#B6862C] mx-auto mb-0.5"></div>

              {/* College Details - Desktop */}
              <div className="space-y-0 text-xs md:text-sm text-[#224D70]">
                <p className="font-medium">
                  Tal. &amp; Dist. Satara - 415 519, Maharashtra, India.
                </p>
                <p className="font-medium">
                  Recognised by: Bar Council of India (BCI) &amp; UGC under 2(f) and 12(B)
                </p>
              </div>
            </div>

            {/* Right Side - 25th Anniversary Image - Desktop */}
            <div className="flex-shrink-0 relative flex items-center justify-center">
              {/* First Background Circle - Outer Layer */}
              <div className="absolute w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 rounded-full bg-gradient-to-br from-[#234E70] to-[#0097B2] opacity-100 shadow-2xl"></div>

              {/* Second Background Circle - Middle Layer */}
              <div className="absolute w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 rounded-full bg-gradient-to-br from-[#FFAE50] to-[#B6862C] opacity-90 shadow-md"></div>

              {/* Main Image Circle - Front Layer */}
              <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 rounded-full overflow-hidden shadow-xl z-10">
                <Image
                  src="/header/25.png"
                  alt="25th Anniversary"
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Recognition Section - Mobile Optimized */}
      <div className="w-full bg-gradient-to-r from-[#224D70] to-[#0097B2] py-0.5 sm:py-1 shadow-lg">
        <div className="px-3 sm:px-4 md:px-6">
          <div className="flex flex-col sm:flex-row justify-center items-center text-white text-xs sm:text-sm font-regular space-y-1 sm:space-y-0">
            {/* NAAC Accreditation */}
            <span className="flex items-center text-center">
              <span className="mr-1 text-blue-200">•</span>
              <span className="hidden sm:inline">
                NAAC GRADE &apos;A+&apos; (CGPA 3.42)
              </span>
              <span className="sm:hidden">
                NAAC GRADE &apos;A+&apos; (3.42)
              </span>
            </span>

            {/* Affiliation */}
            <span className="flex items-center text-center sm:ml-4">
              <span className="mr-1 text-blue-200">•</span>
              <span className="hidden sm:inline">
                Affiliated to Shivaji University, Kolhapur&apos;s
              </span>
              <span className="sm:hidden">
                Affiliated to Shivaji University
              </span>
            </span>

            {/* Government Recognition - Mobile Optimized */}
            <span className="flex items-center text-center text-xs leading-tight sm:ml-4">
              <span className="mr-1 text-blue-200">•</span>
              <span className="hidden sm:inline">
                शासन मान्यता उच्च व तंत्र शिक्षण विभाग क्र. एनजीसी २०००/ नमवि/
                (१/२०००) मशि ३ दि. २८ जून, २०००
              </span>
              <span className="sm:hidden">
                शासन मान्यता उच्च व तंत्र शिक्षण विभाग
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
