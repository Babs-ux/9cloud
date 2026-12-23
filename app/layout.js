import "./globals.css";
import Navbar from "@/components/Navbar";





export const metadata = {
  title: "9cloud",
  description: "Elevate. Innovate. Accelerate...with 9Cloud",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <div className="w-full min-h-screen flex flex-col gap-5">
          {/* Navbar component */}
          <Navbar />


          {/* All other page content — each top-level child will get separated by gap-5 */}
          <main className="w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
