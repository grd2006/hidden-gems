import Link from "next/link";
export default function FoodActivities() {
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
        <h1 className="text-3xl font-bold mb-8">Food & Activities You Can Not Miss</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col border rounded-lg p-6 bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Fish Curry Rice</h2>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                food
              </span>
            </div>
            <p className="text-gray-600">Tip: Best enjoyed for lunch at local restaurants</p>
          </div>
          <div className="flex flex-col border rounded-lg p-6 bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Scuba Diving</h2>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                activity
              </span>
            </div>
            <p className="text-gray-600">Tip: Perfect conditions between October and May</p>
          </div>
          <div className="flex flex-col border rounded-lg p-6 bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Feni Tasting</h2>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                food
              </span>
            </div>
            <p className="text-gray-600">Tip: Try at sunset in beach shacks</p>
          </div>
          <div className="flex flex-col border rounded-lg p-6 bg-gradient-to-br from-yellow-100 to-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Spice Plantations</h2>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                activity
              </span>
            </div>
            <p className="text-gray-600">Tip: Morning visits recommended for best experience</p>
          </div>
        </div>
      </div>
    </div>
  );
}