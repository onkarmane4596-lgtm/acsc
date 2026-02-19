import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import FeedbackAnalysisClient from "./FeedbackAnalysisClient";

export const metadata = {
  title: "Feedback Analysis",
  description:
    "Stakeholder-wise Feedback Analysis and Action Taken Report",
};

export default function Page() {
  return (
    <>
      <Topbar />
      <Header />
      <Navbar />
      <FeedbackAnalysisClient />
      <Footer />
    </>
  );
}
