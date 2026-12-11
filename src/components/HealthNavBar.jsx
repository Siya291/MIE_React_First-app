export default function HealthNavBar() {
  return (
    <>
      <section className="health-navbar">
        <div className="container mx-auto">
          <nav className="flex items-center justify-between py-4">
            <div className="text-2xl font-bold text-gray-800">
              <img
                src="https://media.easy-peasy.ai/9758c4b5-df81-44d3-870a-c707969d582a/24d50f27-868b-4665-9153-46f28ccdb4a6_medium.webp"
                alt="Health Logo"
                className="rounded-full w-10 h-10"
              />
            </div>
            <div className="">
              <ul className="text-bold rounded-full bg-white p-2 flex space-x-4 text-gray-600">
                <li>Abuja, Nigeria ⌄</li>
              </ul>
            </div>
            <div className="bell-icon bg-white">
              <img
                src="https://img.icons8.com/?size=100&id=eMfeVHKyTnkc&format=png&color=000000"
                alt="Bell Icon"
                className="w-6 h-6"
              />
            </div>
          </nav>
        </div>
      </section>
    </>
  );
}
