import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import SSRLinksPage from "./SSRLinksPage";

export const metadata = {
  title: "SSR Links | NAAC Accreditation",
  description:
    "Criterion-wise Self Study Report (SSR) documents for NAAC Accreditation.",
};

export default function Page() {
  return (
    <>
      <Topbar />
      <Header />
      <Navbar />
      <SSRLinksPage />
      <Footer />
    </>
  );
}
