export default function Contact() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-blue-500">
      <div className="max-w-2xl mx-auto">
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