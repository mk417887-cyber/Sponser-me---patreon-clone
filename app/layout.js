
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import SessionWrapper from "@/Components/SessionWrapper";



export const metadata = {
  title: "Sponser me",
  description: "A website to sponser the creators",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body  className="bg-[#ffffff] text-black">
      <SessionWrapper> 
      <Navbar />
          <div className=" min-h-screen bg-[#ffffff]  text-black">
            {children}
          </div>
          <Footer />
          </SessionWrapper> 
      </body>
    </html>
  );
}
