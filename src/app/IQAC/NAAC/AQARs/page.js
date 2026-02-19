import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import AQARClient from "./AQARClient";

export const metadata = {
  title: "AQAR",
  description:
    "Annual Quality Assurance Report (AQAR) documents criterion-wise of Arts, Commerce College, Nagthane",
  keywords:
    "AQAR, AQAR Documents, NAAC AQAR, Arts Commerce College Nagthane",
};

export default function Page() {
  return (
    <>
      <Topbar />
      <Header />
      <Navbar />

      {/* CLIENT COMPONENT */}
      <AQARClient />

      <Footer />
    </>
  );
}
