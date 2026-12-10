import Link from "next/link";
export default function Navbar() 
{
  return (
    <nav className="flex items-center justify-between bg-green-50 px-6 py-4">
      <Link href="/" className="text-xl font-bold text-green-800">
        Pranathi&apos;s Wellness World
      </Link>
      <div className="flex gap-6 text-green-900">
        <Link href="/">Home</Link>
        <Link href="/services">Services</Link>
        <Link href="/about">Pranathi&apos;s Journey</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}