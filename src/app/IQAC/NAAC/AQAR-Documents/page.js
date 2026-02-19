"use client";

import { useState, useEffect, Fragment } from "react";
import { FiDownload, FiSearch, FiChevronRight, FiFileText } from "react-icons/fi";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AqarDocumentsPage() {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCriteria, setActiveCriteria] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    // NEW: Year State
    const [years, setYears] = useState([]);
    const [activeYear, setActiveYear] = useState("");

    useEffect(() => {
        const fetchDocs = async () => {
            try {
                // Using the new AQAR Supporting Docs API
                const res = await fetch("/api/aqar-supporting-docs", { next: { revalidate: 60 } });
                const result = await res.json();
                if (result.success) {
                    // Extract Unique Years and Sort Descending
                    const uniqueYears = [...new Set(result.data.map(d => d.year))].sort().reverse();
                    setYears(uniqueYears);
                    if (uniqueYears.length > 0) {
                        setActiveYear(uniqueYears[0]);
                    }

                    // Map new API data to existing UI structure
                    const mappedData = result.data.map(d => ({
                        id: d.id,
                        year: d.year, // Keep year separate
                        criteria: d.criterion_title,
                        subpoint: d.criteria_subpoint || 'General', // Removed Year Prefix
                        metric_no: d.metric_no,
                        metric_name: d.metric_description,
                        document_path: d.pdf_url
                    }));

                    setDocuments(mappedData);
                }
            } catch (error) {
                console.error("Error fetching documents:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDocs();
    }, []);

    // Filter documents by Active Year
    const yearDocs = documents.filter(doc => doc.year === activeYear);

    // Derive Criteria from the Selected Year's Documents
    const criteriaList = [...new Set(yearDocs.map(d => d.criteria))].sort();

    // Effect to reset/set Active Criteria when Active Year changes
    useEffect(() => {
        if (criteriaList.length > 0) {
            // If currently selected criteria exists in the new list, keep it. Otherwise, select the first one.
            if (!criteriaList.includes(activeCriteria)) {
                setActiveCriteria(criteriaList[0]);
            }
        } else {
            setActiveCriteria("");
        }
    }, [activeYear, criteriaList, activeCriteria]); // Added activeCriteria to deps for safety, though mostly activeYear/criteriaList drives this

    // Filter documents by Active Criteria (from the Year Docs)
    const criteriaDocs = yearDocs.filter(doc => doc.criteria === activeCriteria);

    const filteredDocs = criteriaDocs.filter(doc =>
        doc.metric_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.metric_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.subpoint.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Group filtered documents by subpoint
    const docsBySubpoint = filteredDocs.reduce((acc, doc) => {
        if (!acc[doc.subpoint]) {
            acc[doc.subpoint] = [];
        }
        acc[doc.subpoint].push(doc);
        return acc;
    }, {});

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Topbar />
            <Header />
            <Navbar />

            {/* HEADER - Styled like NAAC-Documents */}
            <div className="relative overflow-hidden bg-[#234E70] py-10">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
                    <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-2 relative z-10 text-center">
                    <h1 className="text-4xl md:text-4xl font-black text-white uppercase tracking-tighter mb-3">
                        AQAR Supporting Documents
                    </h1>
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
                        <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
                        <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
                    </div>
                </div>

                {/* Decorative abstract shape */}
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/20 blur-[100px] rounded-full"></div>
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/50 blur-[100px] rounded-full"></div>
            </div>

            <main className="flex-grow max-w-7xl mx-auto px-6 py-10 w-full">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-10 h-10 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : documents.length === 0 ? (
                    <div className="bg-gray-50 rounded-lg p-12 text-center border">
                        <p className="text-gray-500 font-medium">No AQAR documents uploaded yet.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-8">
                        {/* YEAR TABS */}
                        {years.length > 0 && (
                            <div className="flex flex-wrap justify-center gap-3">
                                {years.map((year) => (
                                    <button
                                        key={year}
                                        onClick={() => setActiveYear(year)}
                                        className={`
                                            px-6 py-2.5 rounded-full text-base font-bold transition-all duration-300 shadow-sm
                                            ${activeYear === year
                                                ? "bg-[#234E70] text-white shadow-md scale-105"
                                                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-[#234E70] hover:border-[#234E70]/30"}
                                        `}
                                    >
                                        {year}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* SIDEBAR */}
                            <div className="lg:w-72 shrink-0">
                                <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
                                    <div className="flex flex-col gap-2">
                                        {criteriaList.length > 0 ? (
                                            criteriaList.map((criteria) => (
                                                <button
                                                    key={criteria}
                                                    onClick={() => setActiveCriteria(criteria)}
                                                    className={`
                                                        w-full text-left px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-between group/item
                                                        ${activeCriteria === criteria
                                                            ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                                                            : "text-gray-600 hover:bg-gray-50 hover:text-[#234E70]"}
                                                    `}
                                                >
                                                    <div className="flex items-center gap-3 flex-1 min-w-0"> {/* added flex-1 and min-w-0 for flex child constraint if needed, but break-words handles text */}
                                                        <div className={`p-2 rounded-lg transition-colors shrink-0 ${activeCriteria === criteria ? "bg-white/20" : "bg-gray-100 group-hover/item:bg-white"}`}>
                                                            <FiFileText size={18} />
                                                        </div>
                                                        <span className="break-words leading-tight">{criteria}</span> {/* Removed truncate, added break-words */}
                                                    </div>
                                                    <FiChevronRight className={`shrink-0 transition-all duration-300 ${activeCriteria === criteria ? "opacity-100 translate-x-1" : "opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"}`} />
                                                </button>
                                            ))
                                        ) : (
                                            <div className="text-center py-8 text-gray-400 text-sm">
                                                No criteria found for this year.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-grow">
                                {/* Search */}
                                <div className="mb-6 flex gap-4">
                                    <div className="relative flex-grow">
                                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder={`Search within ${activeYear || "selected year"}...`}
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#0097B2]/20 transition-all text-[14px] font-medium"
                                        />
                                    </div>
                                </div>

                                <div className="overflow-x-auto rounded-xl border border-gray-300 shadow-sm">
                                    <table className="w-full border-collapse text-[14px]">
                                        <thead>
                                            <tr>
                                                <th className="px-4 py-4 border border-gray-300 text-[#234E70] font-black uppercase tracking-tight text-center w-32 bg-gray-50/50">Metric No.</th>
                                                <th className="px-4 py-4 border border-gray-300 text-[#234E70] font-black uppercase tracking-tight text-center bg-gray-50/50">Metric</th>
                                                <th className="px-4 py-4 border border-gray-300 text-[#234E70] font-black uppercase tracking-tight text-center w-32 bg-gray-50/50">Document</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Object.keys(docsBySubpoint).length === 0 ? (
                                                <tr>
                                                    <td colSpan="3" className="px-6 py-10 text-center text-gray-400 italic font-medium">
                                                        No AQAR results found matching your criteria.
                                                    </td>
                                                </tr>
                                            ) : (
                                                Object.keys(docsBySubpoint).sort().map((subpoint) => (
                                                    <Fragment key={subpoint}>
                                                        {/* Subheader Row */}
                                                        <tr>
                                                            <td colSpan="3" className="bg-[#FFAE50] text-center font-bold py-2.5 border border-gray-300 text-black text-[14px] tracking-tight">
                                                                {subpoint}
                                                            </td>
                                                        </tr>
                                                        {/* Data Rows */}
                                                        {docsBySubpoint[subpoint].map((doc) => (
                                                            <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                                                                <td className="px-4 py-5 border border-gray-300 text-center font-bold text-gray-800 align-middle">
                                                                    <div className="flex flex-col items-center">
                                                                        <span>{doc.metric_no}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-5 border border-gray-300 text-gray-800 leading-relaxed font-medium align-middle">
                                                                    {doc.metric_name}
                                                                </td>
                                                                <td className="px-4 py-5 border border-gray-300 text-center align-middle">
                                                                    <a
                                                                        href={doc.document_path}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="inline-block transition-transform hover:scale-110"
                                                                    >
                                                                        <img
                                                                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/267px-PDF_file_icon.svg.png"
                                                                            alt="PDF"
                                                                            className="w-9 h-9 mx-auto drop-shadow-sm"
                                                                        />
                                                                    </a>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </Fragment>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
