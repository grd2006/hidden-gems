import Link from "next/link";
export default function Contact() {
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
      <div className="max-w-2xl py-8 mx-auto">
        <h1 className="text-3xl font-bold mb-8">Contact Us</h1>
        <div className="flex flex-col gap-8">
          <div className="border rounded-lg p-6 bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-xl font-bold mb-4">About This Guide</h2>
            <p className="text-gray-600">
              Created with love by a local Goan to help visitors discover the true
              essence of Goa beyond the typical tourist spots.
            </p>
          </div>
          <div className="border rounded-lg p-6 bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-xl font-bold mb-4">Get in Touch</h2>
            <div className="flex flex-col gap-4">
              <p>Email: guide@goahiddens.com</p>
              <p>Instagram: @goahiddens</p>
              <p>Official Tourism: <a href="https://goa-tourism.com" className="text-blue-600 hover:underline">goa-tourism.com</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}