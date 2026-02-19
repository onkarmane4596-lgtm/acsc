"use client";

import { useState, useEffect, Fragment } from "react";
import {
    FileText,
    Search,
    ChevronRight,
    Download,
    Calendar
} from "lucide-react";

export default function AQARDocumentsClient() {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState("");
    const [activeCriteria, setActiveCriteria] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [years, setYears] = useState([]);

    useEffect(() => {
        const fetchDocs = async () => {
            try {
                const res = await fetch("/api/aqar-supporting-docs", { next: { revalidate: 60 } });
                const result = await res.json();
                if (result.success && Array.isArray(result.data)) {
                    setDocuments(result.data);

                    // Extract years
                    const uniqueYears = [...new Set(result.data.map(d => d.year))].sort().reverse();
                    setYears(uniqueYears);

                    if (uniqueYears.length > 0) {
                        setSelectedYear(uniqueYears[0]);
                    }
                }
            } catch (error) {
                console.error("Error fetching documents:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDocs();
    }, []);

    // 1. Filter by Year
    const yearDocs = documents.filter(doc => doc.year === selectedYear);

    // 2. Get Criteria for this Year
    const criteriaList = [...new Set(yearDocs.map(d => d.criterion_title))].sort();

    // 3. Set default criteria when year changes
    useEffect(() => {
        if (criteriaList.length > 0 && !criteriaList.includes(activeCriteria)) {
            setActiveCriteria(criteriaList[0]);
        }
    }, [selectedYear, criteriaList, activeCriteria]);

    // 4. Filter by Active Criteria
    const criteriaDocs = yearDocs.filter(doc => doc.criterion_title === activeCriteria);

    // 5. Filter by Search
    const filteredDocs = criteriaDocs.filter(doc =>
        doc.metric_description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.metric_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.criteria_subpoint?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 6. Group by Subpoint
    const docsBySubpoint = filteredDocs.reduce((acc, doc) => {
        const subpoint = doc.criteria_subpoint || "General";
        if (!acc[subpoint]) {
            acc[subpoint] = [];
        }
        acc[subpoint].push(doc);
        return acc;
    }, {});

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            {/* HEADER */}
            <div className="relative overflow-hidden bg-[#234E70] py-10">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
                    <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
                        AQAR Supporting Documents
                    </h1>
                    <div className="mt-6 flex items-center justify-center gap-4">
                        <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
                        <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
                        <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
                    </div>
                </div>
            </div>

            <main className="flex-grow max-w-7xl mx-auto px-4 md:px-6 py-10 w-full">

                {/* YEAR SELECTOR */}
                <div className="mb-8 flex justify-center">
                    <div className="bg-white p-2 rounded-xl shadow-md border border-slate-200 inline-flex gap-2">
                        {years.map(year => (
                            <button
                                key={year}
                                onClick={() => setSelectedYear(year)}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${selectedYear === year
                                        ? "bg-[#234E70] text-white shadow-lg"
                                        : "text-slate-500 hover:bg-slate-100"
                                    }`}
                            >
                                {year}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : documents.length === 0 ? (
                    <div className="bg-white rounded-lg p-12 text-center border shadow-sm">
                        <p className="text-slate-500 font-medium">No AQAR documents uploaded yet.</p>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* SIDEBAR - CRITERIA */}
                        <div className="lg:w-72 shrink-0">
                            <div className="bg-white rounded-2xl shadow-lg p-4 sticky top-24 border border-slate-100">
                                <h3 className="text-[#234E70] font-black uppercase tracking-wider text-xs mb-4 px-2">Criteria</h3>
                                <div className="flex flex-col gap-2">
                                    {criteriaList.map((criteria) => (
                                        <button
                                            key={criteria}
                                            onClick={() => setActiveCriteria(criteria)}
                                            className={`
                                                w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-between group/item
                                                ${activeCriteria === criteria
                                                    ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-[#234E70]"}
                                            `}
                                        >
                                            <div className="flex items-center gap-3 overflow-hidden">
                                                <div className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${activeCriteria === criteria ? "bg-white/20" : "bg-slate-100 group-hover/item:bg-white"}`}>
                                                    <FileText size={16} />
                                                </div>
                                                <span className="truncate">{criteria}</span>
                                            </div>
                                            <ChevronRight className={`flex-shrink-0 w-4 h-4 transition-all duration-300 ${activeCriteria === criteria ? "opacity-100 translate-x-1" : "opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"}`} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* MAIN CONTENT */}
                        <div className="flex-grow">
                            {/* SEARCH */}
                            <div className="mb-6">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search within this criteria..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#0097B2]/20 transition-all text-sm font-medium shadow-sm"
                                    />
                                </div>
                            </div>

                            {/* TABLE */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-slate-50 border-b border-slate-200">
                                                <th className="px-6 py-4 text-[#234E70] font-black uppercase tracking-wider text-center w-32 text-xs">Metric No.</th>
                                                <th className="px-6 py-4 text-[#234E70] font-black uppercase tracking-wider text-left text-xs">Metric Description</th>
                                                <th className="px-6 py-4 text-[#234E70] font-black uppercase tracking-wider text-center w-32 text-xs">Document</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {Object.keys(docsBySubpoint).length === 0 ? (
                                                <tr>
                                                    <td colSpan="3" className="px-6 py-12 text-center text-slate-400 italic font-medium">
                                                        No documents found matching your criteria.
                                                    </td>
                                                </tr>
                                            ) : (
                                                Object.keys(docsBySubpoint).sort().map((subpoint) => (
                                                    <Fragment key={subpoint}>
                                                        {/* Subpoint Header */}
                                                        {subpoint !== "General" && (
                                                            <tr className="bg-[#FFF8F0]">
                                                                <td colSpan="3" className="px-6 py-3 text-left font-bold text-[#b87a2c] text-xs uppercase tracking-wide border-t border-slate-100">
                                                                    {subpoint}
                                                                </td>
                                                            </tr>
                                                        )}

                                                        {/* Rows */}
                                                        {docsBySubpoint[subpoint].map((doc) => (
                                                            <tr key={doc.id} className="hover:bg-slate-50 transition-colors group/row">
                                                                <td className="px-6 py-4 text-center font-bold text-[#0097B2] align-top">
                                                                    {doc.metric_no}
                                                                </td>
                                                                <td className="px-6 py-4 text-slate-700 font-medium leading-relaxed align-top">
                                                                    {doc.metric_description}
                                                                </td>
                                                                <td className="px-6 py-4 text-center align-middle">
                                                                    {doc.pdf_url ? (
                                                                        <a
                                                                            href={doc.pdf_url}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-[#0097B2] hover:bg-[#0097B2] hover:text-white transition-all transform hover:scale-110 shadow-sm"
                                                                            title="View Document"
                                                                        >
                                                                            <Download size={18} />
                                                                        </a>
                                                                    ) : (
                                                                        <span className="text-slate-300 text-xs italic">N/A</span>
                                                                    )}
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
        </div>
    );
}
