export default function FoodActivities() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-blue-500">
      <div className="max-w-6xl mx-auto">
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