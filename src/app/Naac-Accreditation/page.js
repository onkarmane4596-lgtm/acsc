import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import NaacAccreditationClient from "./NaacAccreditationClient";

export const metadata = {
  title: "NAAC Accreditation",
  description:
    "NAAC Accreditation Certificates and Reports of Arts, Commerce College, Nagthane",
  keywords:
    "NAAC Accreditation, NAAC Certificate, NAAC Report, Arts Commerce College Nagthane",
};

export default function Page() {
  return (
    <>
      <Topbar />
      <Header />
      <Navbar />


      {/* CLIENT COMPONENT */}
      <NaacAccreditationClient />


      <Footer />
    </>
  );
}
