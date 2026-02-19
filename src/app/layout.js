
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: {
    default: "Arts, Commerce and Science College, Nagthane",
    template: "%s",
  },
  description: "Arts, Commerce and Science College, Nagthane (Satara) provides value-based education across Arts, Commerce and Science streams. The college is known for its dedicated faculty, updated curriculum, practical learning environment and strong academic results. It promotes cultural activities, digital learning, sports and overall personality development. As a trusted institution in rural Maharashtra, the college aims to empower students with knowledge, skills and career-ready competence.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
