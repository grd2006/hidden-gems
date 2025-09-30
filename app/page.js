import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-500">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50  bg-gradient-to-br from-blue-50 to-blue-500">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="font-bold text-xl">
              Goa Guide
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-yellow-200">
                Home
              </Link>
              <Link href="/places" className="hover:text-yellow-200">
                Places to Visit
              </Link>
              <Link href="/food-activities" className="hover:text-yellow-200">
                Food & Activities
              </Link>
              <Link href="/contact" className="hover:text-yellow-200">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-col items-center pt-16">
        <div className="w-full relative h-[60vh]">
          <Image
            src="/images/goa-hero.jpg"
            alt="Goa Beach"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl md:text-6xl text-black font-bold text-center px-4">
              Discover the Hidden Gems of Goa
            </h1>
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 max-w-6xl w-full p-8">
          {/* Intro Section */}
          <div className="text-center max-w-2xl">
            <p className="text-lg">
              Welcome to Goa - where pristine beaches meet rich Portuguese heritage.
              Experience the perfect blend of relaxation and adventure in
              favorite coastal paradise of India.
            </p>
          </div>

          {/* Featured Attractions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col gap-4 p-6 border rounded-lg bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold">Beaches</h3>
              <p>Crystal clear waters and golden sands await</p>
            </div>
            <div className="flex flex-col gap-4 p-6 border rounded-lg bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold">Heritage Sites</h3>
              <p>Centuries of history in beautiful architecture</p>
            </div>
            <div className="flex flex-col gap-4 p-6 border rounded-lg bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold">Local Cuisine</h3>
              <p>Spicy, flavorful and absolutely unforgettable</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
