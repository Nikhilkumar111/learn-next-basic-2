// app/layout.js
import "./globals.css";
import Header from "./components/Header/page";
import Sidebar from "./components/Sidebar/page";
import Footer from "./components/Footer/page";

export const metadata = {
  title: "My Website",
  description: "A modern Next.js website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-100">
        {/* Header */}
        <Header />

        {/* Content Area */}
        <div className="flex flex-1">
          {/* Sidebar (hidden on mobile) */}
          <aside className="hidden md:block">
            <Sidebar />
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6 bg-white shadow-md rounded-lg m-4">
            {children}
          </main>
        </div>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
