import Image from "next/image";
import Link from "next/link";
export default function Places() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-500">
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
      <div className="max-w-6xl py-8 mx-auto">
        <h1 className="text-3xl font-bold mb-8">Must-Visit Spots in Goa</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col border rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="relative w-full h-48">
              <Image 
                src="/images/calangute-beach.jpg"
                alt="Calangute Beach"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-gradient-to-br from-yellow-100 to-blue-200">
              <h2 className="text-xl font-bold mb-2">Calangute Beach</h2>
              <p className="mb-4">The Queen of Beaches, perfect for water sports and relaxation</p>
              <p className="text-sm text-gray-600">Fun fact: Largest beach in North Goa</p>
            </div>
          </div>
          <div className="flex flex-col border rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="relative w-full h-48">
              <Image 
                src="/images/fort-aguada.jpg"
                alt="Fort Aguada"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-gradient-to-br from-yellow-100 to-blue-200">
              <h2 className="text-xl font-bold mb-2">Fort Aguada</h2>
              <p className="mb-4">17th century Portuguese fort with a stunning lighthouse</p>
              <p className="text-sm text-gray-600">Fun fact: Served as a reference point for vessels</p>
            </div>
          </div>
          <div className="flex flex-col border rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="relative w-full h-48">
              <Image 
                src="/images/basilica-of-bom-jesus.jpg"
                alt="Basilica of Bom Jesus"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-gradient-to-br from-yellow-100 to-blue-200">
              <h2 className="text-xl font-bold mb-2">Basilica of Bom Jesus</h2>
              <p className="mb-4">UNESCO heritage site housing remains of St. Francis Xavier</p>
              <p className="text-sm text-gray-600">Fun fact: One of the oldest churches in Goa</p>
            </div>
          </div>
          <div className="flex flex-col border rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="relative w-full h-48">
              <Image 
                src="/images/dudhsagar-falls.jpg"
                alt="Dudhsagar Falls"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-gradient-to-br from-yellow-100 to-blue-200">
              <h2 className="text-xl font-bold mb-2">Dudhsagar Falls</h2>
              <p className="mb-4">Four-tiered waterfall in the Mandovi River</p>
              <p className="text-sm text-gray-600">Fun fact: Fifth tallest waterfall of India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}