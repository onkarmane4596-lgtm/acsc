"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CrossCuttingIssuesPage() {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Default data structure - will be replaced by backend data
  const defaultTableData = [
    // Marathi Section
    {
      id: 1,
      course: "Marathi",
      courseRowSpan: 4,
      chapters:
        "पन्नासपैकी शून्य मार्क्स - शांताबाई शेळके, वासना - भास्कर चंदनशिवे, माणसासारखा माणूस असूनही, आग आणि फुपाटा - प्रज्ञा पवार, माती, पंख आणि आकाश - ज्ञानेश्वर मुळे, काव्यगंध (कविता), मराठी वाङ्मयाचा इतिहास, मुलखावेगळी माणसं",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 2,
      course: "Marathi",
      courseRowSpan: 0, // Merged with previous
      chapters:
        "जांभळढव्ह - भास्कर चंदनशिवे, फुलराणी, अप्सरांचे गाणे - बालकवी, एका वृक्षाची गोष्ट-कवी लोकनाथ यशवंत, काव्यगंध (कविता), मराठी वाङ्मयाचा इतिहास, मुलखावेगळी माणसं",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 3,
      course: "Marathi",
      courseRowSpan: 0,
      chapters:
        "शब्दांचे मोल - चंद्रशेखर धर्माधिकारी, पंढरीसी जावे, मानवाचे धर्म अनेक - महात्मा फुले, भविष्य- कवी लोकनाथ यशवंत",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
    },
    {
      id: 4,
      course: "Marathi",
      courseRowSpan: 0,
      chapters:
        "शब्दांचे मोल - चंद्रशेखर धर्माधिकारी, निवड यशवंतराव चव्हाण, तडा, लालचिखल - भास्कर चंदनशिवे, मराठी भाषा आणि अर्थार्जनाच्या संधी",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
    },
    // Hindi Section
    {
      id: 5,
      course: "Hindi",
      courseRowSpan: 6,
      chapters:
        "बालिका का परिचय, माँ जब खाना परोसती थी, स्त्री मुक्ति की मशाल, जीती बाजी की हार, दोहरा अभिशाप, कितने प्रश्न करू",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 6,
      course: "Hindi",
      courseRowSpan: 0,
      chapters: "वसंत या गया, किसान के घर से, पहाड़, धरती और धान",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 7,
      course: "Hindi",
      courseRowSpan: 0,
      chapters:
        "भिक्षुक, बाजार, तेरी खोपड़ी के अंदर, अजीब सी मुश्किल, जीवन और शिक्षण, सूरदास",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
      humanValuesRowSpan: 2,
    },
    {
      id: 8,
      course: "Hindi",
      courseRowSpan: 0,
      chapters: "संस्कार और भावना, महात्मा गांधी",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
      humanValuesRowSpan: 0,
    },
    {
      id: 9,
      course: "Hindi",
      courseRowSpan: 0,
      chapters:
        "पत्राचार, अनुवाद, नया बैंक, विज्ञापन युग, काव्य के तत्व प्रयोजन, भाषा उत्पति सिद्धांत",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
      professionalEthicsRowSpan: 2,
    },
    {
      id: 10,
      course: "Hindi",
      courseRowSpan: 0,
      chapters: "पारिभाषिक शब्दावली, महाकाव्य",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
      professionalEthicsRowSpan: 0,
    },
    // English Section
    {
      id: 11,
      course: "English",
      courseRowSpan: 4,
      chapters:
        "All the World Is a Stage by Shakespeare, Nagamandala by Girish Karnad, Harvest by Manjula Padmanabhan",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 12,
      course: "English",
      courseRowSpan: 0,
      chapters:
        "The Solitary Reaper by Wordsworth, The Tiger by William Blake, Mending Wall by Robert Frost, A River by A. K. Ramanujan, Felling of the Bunyan Tree by Dilip Chitre, The Cuckoo by Wordsworth",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 13,
      course: "English",
      courseRowSpan: 0,
      chapters:
        "In Passion's Shadow By Mohan Rakesh, To My Countrymen by Abdul Kalam, The Shroud by Saratchandra Chatterjee, Laloo by S. Chatterjee, Light Oh Where Is the Light?, I Say unto Warish Shah by Amrita Pritam, A Smile by Bill Naughtan, The Highway by Ray Bradbury, Father Returning Home by Dilip Chitre, Partition Causes and Effects, A Train to Pakistan by K. Singh, Home and Exile, Toba TEk Singh by Saddat Hasan Manto, Animal Farm by George Orwell, Module, Song of Youth by A. P. J. Abdul Kalam, Three Question by Leo Tolstoy, On Smiles by A. G. Gardiner, War by Luigi Pirandello, I AM the People, the Mob by Carl Sandburg",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
    },
    {
      id: 14,
      course: "English",
      courseRowSpan: 0,
      chapters:
        "Developing Vocabulary, English for General Purposes, On Saying Please by A. G. Gardiner, Oral Skills, Conversation Skills, Developing Writing Skills, E-communication, English for Banking and Industries, Theories of Adaptation, Interview Skills, Grammar for Competitive Exams, Writing Skills for Competitive Examination, Group Discussion, Note making and note taking, Media Writing, Business Correspondence Telephonic Communication, Oral Skills, Four Minutes That Get You Hired, English for Banking and Industries",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
    },
    // Economics Section
    {
      id: 15,
      course: "Economics",
      courseRowSpan: 3,
      chapters:
        "Size and causes of Growth of Population in India, Demographic Profile of Population in India, Sex Computation, Age Computation, Occupational Distribution, Life expectancy, Thomas Malthus, Theory of population, Co-operative Processing and women empowerment, Co-operative Processing and women empowerment, Indian population",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 16,
      course: "Economics",
      courseRowSpan: 0,
      chapters:
        "Population Growth and Economic Development, Sustainable development, Green Revolution, problem of rising economic and social inequality, Sustainable and green development, Rajeshri Shahu Maharaj Water Management Policy, Sustainable Development, Concept of Scientific Socialism and Materialist approach, Thomas Malthus, Theory of population, Food security in India, Unemployment and poverty",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 17,
      course: "Economics",
      courseRowSpan: 0,
      chapters:
        "Human Development Index, Socialism, Co-operative Judicial system, Optimism of Smith, Division of Labour, Human capital and economic development, Mahatma Phule and education, Mahatma Gandhi Concept of Gram Swarajya, Dadabhai Nauroji: Drain theory, Dr. Babasaheb Ambedkar development policy, Consumer's equilibrium, Black Money - Causes and remedies",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
    },
    // General Topics
    {
      id: 28,
      course: "",
      courseRowSpan: 0,
      chapters: "Concept of Caste and State Socialism, Civil Society",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 29,
      course: "",
      courseRowSpan: 0,
      chapters: "Preamble, Fundamental Rights, Directive Principals of State Policy",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
    },
    // History Section
    {
      id: 30,
      course: "History",
      courseRowSpan: 6,
      chapters:
        "Poverty, Unemployment, Measures to correct economic and social inequality, Liberalization, Privatization, Globalization, Role of Cooperative Registrar, Role of Co-operative Auditor, Banker's rights and obligations, Bank Customers Rights and obligations, Planning Commission and National Development Council, NITI Ayog, Criteria of good sampling, Concept of Nationalism, Demand and supply",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
    },
    {
      id: 31,
      course: "History",
      courseRowSpan: 0,
      chapters:
        "Chh. Shivaji Maharaj, Sambhaji Maharaj, Maharani Tarabai, Social Reformers, National Leaders, Women Rights, Chandragupta Maurya and Ashoka, Allaudin Khilji, Krishnadevraya, Chandbibi, Chh. Shivaji Maharaj, Karl Marx, Abraham Lincoln",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 32,
      course: "History",
      courseRowSpan: 0,
      chapters:
        "Agricultural Environment, Industry, Trade, Natural Disasters (Earthquakes - Koyna, Latur), Making of a Colonial Economy, De-industrialization, second urbanization, Agriculture and Land Revenue, Impact of Imperialism and Wars",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 33,
      course: "History",
      courseRowSpan: 0,
      chapters:
        "Judicial Administration, Society, Pilgrimage Centres, Educational Development, Revolts against Company Rule, Peasants and Workers, The Epics (Ramayana and Mahabharata), Teachings (Gautama Buddha, Vardhamana Mahavira), French Revolution",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
    },
    {
      id: 34,
      course: "History",
      courseRowSpan: 0,
      chapters:
        "Village communities, Trade & Industry, Administration and Management, Agriculture Development (M.H), Industry (Sugar Factory & Milk Diary), Land revenue settlements, Heritage Tourism, Industrial Revolution",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
    },
    {
      id: 35,
      course: "History",
      courseRowSpan: 0,
      chapters:
        "The Problem of Population, Violence Against Women, Status and Development of Indian Women, Problems of Rural Community, Panchayat Raj System",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    // Sociology Section
    {
      id: 36,
      course: "Sociology",
      courseRowSpan: 4,
      chapters: "Village Environmental Crisis, Social Development",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 37,
      course: "Sociology",
      courseRowSpan: 0,
      chapters:
        "Secularism & National Integration, Role of Social Reformers in Social Change, Indian Society, Sociological Thinkers in India",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
    },
    {
      id: 38,
      course: "Sociology",
      courseRowSpan: 0,
      chapters:
        "Sociology As a Profession: Policy, Teaching & Research, Recent Trends, Interview and Questionnaire",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
    },
    {
      id: 39,
      course: "Sociology",
      courseRowSpan: 0,
      chapters: "Feminism",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    // Political Science Section
    {
      id: 40,
      course: "Political Science",
      courseRowSpan: 2,
      chapters: "Environmentalism",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 41,
      course: "Political Science",
      courseRowSpan: 0,
      chapters:
        "Basic Features of Indian Constitution, Preamble, Democracy, Freedom, Liberty, Equality, Justice, Rights and Duties, Poverty, Mahatma Phule and Theory of State, Mahadev Govind Ranade's Thoughts of Social Reforms, Gandhi's Thoughts of Ahinsa, Gandhi's Concept of Swaraj, Gandhi's Concept of Religion, Dr. Ambedkar's",
      issues: {
        gender: false,
        environment: false,
        humanValues: true,
        professionalEthics: false,
      },
    },
    // Geography Section
    {
      id: 18,
      course: "Geography",
      courseRowSpan: 5,
      chapters: "Population",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 19,
      course: "Geography",
      courseRowSpan: 0,
      chapters:
        "Atmosphere, Lithosphere, Denudation, Major Resources of Geography, Sustainable Resource Development, Basic of Soil Geography, Formation & Properties, Soil Classification & Distribution, Applied Oceanography, Nature of Environmental Studies, Ecosystem Natural Resources & Associated problems, Biodiversity 7 Its Conservation, Environmental Pollution, Social Issues of the Environment, Environmental protection-Policies & Practises",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
      environmentRowSpan: 2,
    },
    {
      id: 20,
      course: "Geography",
      courseRowSpan: 0,
      chapters:
        "Fundamental of Entrepreneurship - Micro, Small and Medium enterprises, Women Entrepreneurs Gender, Cooperative and Women Empowerment",
      issues: {
        gender: true,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 21,
      course: "Geography",
      courseRowSpan: 0,
      chapters:
        "Modern Management Practices - Customer relationship Management, Disaster Management, Stress Management, International Management",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 22,
      course: "Geography",
      courseRowSpan: 0,
      chapters:
        "Modern Management Practices - Disaster Management, Stress Management, International Management, Farm Accounting, Insurance Claim",
      issues: {
        gender: false,
        environment: true,
        humanValues: false,
        professionalEthics: false,
      },
      environmentRowSpan: 2,
    },
    // Commerce Section
    {
      id: 23,
      course: "Commerce",
      courseRowSpan: 5,
      chapters:
        "Principals of Management and Application - Planning, Organizing, Communication, Leadership and Motivation, Controlling",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 24,
      course: "Commerce",
      courseRowSpan: 0,
      chapters:
        "Principle of Marketing - Consumer Behaviour, Rural Marketing, Online Marketing, Green Marketing, Marketing Mix Product, Marketing Mix",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 25,
      course: "Commerce",
      courseRowSpan: 0,
      chapters:
        "Insurance - Introduction to Insurance, Life Insurance Policy, General Insurance Business in India",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: false,
      },
    },
    {
      id: 26,
      course: "Commerce",
      courseRowSpan: 0,
      chapters:
        "Financial Accounting - Introduction of Accounting, Consignment Accounting, Accounts for Professionals, Accounting for Conversion partnership firm in to Limited Company, Branch Accounting, Computer Accounting Through Tally ERP",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
      professionalEthicsRowSpan: 2,
    },
    {
      id: 27,
      course: "Commerce",
      courseRowSpan: 0,
      chapters:
        "Advanced Accountancy - Bank Final Accounts, GST Accounting with practical's using Tally, Hire Purchase System, Financial Statement Analysis, Cash Flow Analysis, Audit of Specific Items in Financial Statements, Company Audit, Income from Salary, Income from House Property, Income from Business/Profession, Income from Capital Gain, Income from Other Sources, Computation of Gross Total Income and Tax Liability in respect of Individuals only",
      issues: {
        gender: false,
        environment: false,
        humanValues: false,
        professionalEthics: true,
      },
      professionalEthicsRowSpan: 0,
    },
  ];

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/cross-cutting-issues');
        // const data = await response.json();
        // setTableData(data);

        // For now, use default data
        setTableData(defaultTableData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching cross-cutting issues data:", error);
        setTableData(defaultTableData);
        setLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Helper function to get issue label
  const getIssueLabel = (issues) => {
    if (issues.gender) return "Gender";
    if (issues.environment) return "Environment and Sustainability";
    if (issues.humanValues) return "Human Values";
    if (issues.professionalEthics) return "Professional Ethics";
    return "";
  };

  // Helper function to calculate issue rowspan
  const getIssueRowSpan = (currentIndex) => {
    if (currentIndex >= tableData.length) return 0;

    const currentRow = tableData[currentIndex];
    const issueLabel = getIssueLabel(currentRow.issues);
    if (!issueLabel) return 0;

    let rowSpan = 1;

    // Check next rows for same issue within same course
    for (let i = currentIndex + 1; i < tableData.length; i++) {
      const nextRow = tableData[i];
      // If course changes, stop
      if (nextRow.course !== currentRow.course) break;
      // If same issue, increment rowspan
      if (getIssueLabel(nextRow.issues) === issueLabel) {
        rowSpan++;
      } else {
        break;
      }
    }

    return rowSpan;
  };

  // Helper function to check if this row should render issue cell
  const shouldRenderIssueCell = (currentIndex) => {
    if (currentIndex >= tableData.length) return false;

    const currentRow = tableData[currentIndex];
    const issueLabel = getIssueLabel(currentRow.issues);

    // If no issue, always render empty cell
    if (!issueLabel) return true;

    // If first row, always render
    if (currentIndex === 0) return true;

    const prevRow = tableData[currentIndex - 1];

    // If course changed, render
    if (prevRow.course !== currentRow.course) return true;

    // If previous row has different issue, render
    return getIssueLabel(prevRow.issues) !== issueLabel;
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Global Header */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Title bar */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">
              CROSS-CUTTING ISSUES
            </h1>
          </div>
          {/* Back to Academics Navigation */}
          <div className="mt-3 flex justify-center">
            <Link
              href="/Academics"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Back to Academics"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 19l-7-7 7-7v4h8v6h-8v4z" />
              </svg>
              <span>Back to Academics</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          {/* Document Header with Images */}


          {/* Table Container */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border-2 border-[#234E70] shadow-lg overflow-hidden">
              {/* Responsive Table Wrapper */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white">
                      <th className="border border-[#234E70] px-3 sm:px-4 py-3 text-left text-xs sm:text-sm font-bold">
                        Course
                      </th>
                      <th className="border border-[#234E70] px-3 sm:px-4 py-3 text-left text-xs sm:text-sm font-bold">
                        Chapters/Units As examples
                      </th>
                      <th className="border border-[#234E70] px-3 sm:px-4 py-3 text-left text-xs sm:text-sm font-bold">
                        Issue Address
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row, index) => {
                      // Track current course for rowspan calculation
                      const isFirstRowOfCourse = row.courseRowSpan > 0;
                      const issueLabel = getIssueLabel(row.issues);
                      const shouldRenderIssue = shouldRenderIssueCell(index);
                      const issueRowSpan =
                        shouldRenderIssue && issueLabel ? getIssueRowSpan(index) : 0;

                      return (
                        <tr
                          key={row.id}
                          className="hover:bg-gray-50 transition-colors duration-150"
                        >
                          {/* Course Column */}
                          {isFirstRowOfCourse ? (
                            <td
                              rowSpan={row.courseRowSpan}
                              className="border border-[#234E70] px-3 sm:px-4 py-3 align-top bg-gray-50 font-semibold text-[#234E70] text-xs sm:text-sm"
                            >
                              {row.course || "-"}
                            </td>
                          ) : row.course === "" ? (
                            <td className="border border-[#234E70] px-3 sm:px-4 py-3 align-top text-gray-400 text-xs sm:text-sm">
                              -
                            </td>
                          ) : null}

                          {/* Chapters/Units Column */}
                          <td className="border border-[#234E70] px-3 sm:px-4 py-3 text-xs sm:text-sm text-gray-700 align-top">
                            <div className="max-w-full break-words">{row.chapters}</div>
                          </td>

                          {/* Issue Address Column */}
                          {shouldRenderIssue && issueLabel ? (
                            <td
                              rowSpan={issueRowSpan}
                              className="border border-[#234E70] px-3 sm:px-4 py-3 align-top font-medium text-[#234E70] text-xs sm:text-sm bg-blue-50"
                            >
                              {issueLabel}
                            </td>
                          ) : shouldRenderIssue && !issueLabel ? (
                            <td className="border border-[#234E70] px-3 sm:px-4 py-3 align-top text-gray-400 text-xs sm:text-sm">
                              -
                            </td>
                          ) : null}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-8 sm:mt-10 bg-white rounded-lg border border-[#B6862C] shadow-md p-4 sm:p-6">
            <div className="flex items-start">
              <svg
                className="w-6 h-6 text-[#FFAE50] mr-3 flex-shrink-0 mt-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="text-lg font-bold text-[#234E70] mb-2">Note</h3>
                <p className="text-sm sm:text-base text-gray-700">
                  This table documents how cross-cutting issues (Gender, Environment and
                  Sustainability, Human Values, and Professional Ethics) are integrated across
                  various courses and their chapters/units. The data will be updated as it becomes
                  available from the backend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
