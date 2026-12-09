export default function Details() {
  return (
    <section className="py-12">
      <div className="container flex justify-between mx-auto px-4">
        <div>
            <h2 className="text-3xl font-bold mb-4">Details</h2>
        <p className="text-lg text-gray-700 mb-8">
          This is a simple details section containing relevant information about the product or service.
        </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <img
            className="w-full md:flex-1 object-cover h-96 rounded-lg"
            src="https://www.goeinswilliams.com/new/wp-content/uploads/2026/09/Entreprenuerial-Blog-1024x682.jpg"
            alt="Business handshake over contract"
          />
        </div>
      </div>
    </section>
  );
}