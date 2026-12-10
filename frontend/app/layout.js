import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Pranathi's Wellness World",
  description: "Yoga, therapy and wellness services in Hyderabad.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}