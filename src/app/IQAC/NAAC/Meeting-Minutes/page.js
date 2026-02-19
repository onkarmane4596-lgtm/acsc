import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import IQACMinutesPage from "./IQACMinutesPage";

export const metadata = {
  title: "IQAC Minutes | Arts, Commerce College, Nagthane",
  description:
    "Year-wise IQAC meeting minutes of Arts, Commerce College, Nagthane. Internal Quality Assurance Cell documentation.",
  keywords:
    "IQAC Minutes, IQAC Meetings, NAAC IQAC, Quality Assurance Cell, Arts Commerce College Nagthane",
};

export default function Page() {
  return (
    <>
      <Topbar />
      <Header />
      <Navbar />

      {/* CLIENT COMPONENT */}
      <IQACMinutesPage />

      <Footer />
    </>
  );
}
