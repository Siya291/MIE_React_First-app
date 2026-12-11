export default function HealthHero() {
  return (
    <>
      <section className="health-hero">
        <div className="container mx-auto">
          <div className="flex items-center justify-between py-8">
            <div className="text-2xl font-semibold text-gray-800">
              <h1>Health Solution</h1>
              <div className="flex text-2xl font-semibold text-gray-800">
                <h2>Made Simple</h2>
                <img
                  src="https://img.icons8.com/?size=100&id=23291&format=png&color=000000"
                  alt="Doctor Icon"
                  className="rounded-full w-7 h-"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-2">
              <img
                src="https://img.icons8.com/?size=100&id=hxUYNckTQ6tb&format=png&color=000000"
                alt="Search Icon"
                className="w-6 h-6"
              />
              <input
                type="text"
                placeholder="Health Packages"
                className="bg-white py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <img
                src="https://img.icons8.com/?size=100&id=XYLSWi4rljZe&format=png&color=000000"
                alt="Filter Icon"
                className="w-6 h-6"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
