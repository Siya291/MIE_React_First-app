import HealthFooter from "./HealthFooter";
import HealthHero from "./HealthHero";
import HealthNavBar from "./HealthNavBar";

export default function HealthBody() {
  return (
    <>
      <section className="health-body bg-gray-100 p-2">
        <HealthNavBar />
        <HealthHero />
        <div className="container mx-auto">
          <div className="py-8">
            <h2 className="text-xl font-semibold text-gray-800">
              Upcoming Schedule
            </h2>
            <div className="mt-4">
              <div className="bg-blue-500 justify-between shadow-md rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTrxuGkqRlpz76P63c2cmOG6Pi6g24lNK1NAzuUio-Mw&s=10"
                      alt="caller"
                      className="rounded-full w-10 h-10"
                    />
                    <p>
                      <span className="text-white font-semibold">
                        Elizabeth Henry
                      </span>
                      <br />
                      <span className="text-white text-sm">
                        Nixon Care Hospital
                      </span>
                    </p>
                  </div>
                  <img
                    src="https://img.icons8.com/?size=100&id=3Xg5d48HTeev&format=png&color=000000"
                    alt="Call icon"
                    className="rounded-full w-10 h-10 p-1 bg-white"
                  />
                </div>
                <div className="flex items-center gap-2 mt-15">
                  <img
                    src="https://img.icons8.com/?size=100&id=7rJEY44TLTcQ&format=png&color=000000"
                    alt="Calendar"
                    className="rounded-full w-5 h-5"
                  />
                  <ul className="list-disc list-inside text-white">
                    November 30 2024
                  </ul>
                  <img
                    src="https://img.icons8.com/?size=100&id=423&format=png&color=000000"
                    alt="Clock"
                    className="rounded-full w-5 h-5"
                  />
                  <ul className="list-disc list-inside text-white">
                    10:00 to 13:00
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <h2 className="text-xl font-semibold text-gray-800">
              Doctors Specialty
            </h2>
            <h3 className="text-xl font-semibold text-gray-800 rounded-full px-3 py-1 cursor-pointer bg-white hover:bg-gray-300">
              See all
            </h3>
          </div>
          <div className="bg-white grid grid-cols-4 p-4 gap-4 mt-4">
            <div className="bg-gray-200 shadow-md rounded-lg p-4">
              <img
                src="https://img.icons8.com/?size=100&id=X8JMh5lvzwAB&format=png&color=22C3E6"
                alt="Heart Icon"
                className="rounded-full w-16 h-16 mx-auto"
              />
              <h4 className="text-lg font-semibold text-center mt-2">
                Heart Doctor
              </h4>
            </div>
            <div className="bg-gray-200 shadow-md rounded-lg p-4">
              <img
                src="https://img.icons8.com/?size=100&id=u0GyIuPxd5LX&format=png&color=FD7E14"
                alt="Brain Icon"
                className="rounded-full w-16 h-16 mx-auto"
              />
              <h4 className="text-lg font-semibold text-center mt-2">
                Brain Doctor
              </h4>
            </div>
            <div className="bg-gray-200 shadow-md rounded-lg p-4">
              <img
                src="https://img.icons8.com/?size=100&id=V6nNP8AGjjcH&format=png&color=C850F2"
                alt="Kidney Icon"
                className="rounded-full w-16 h-16 mx-auto"
              />
              <h4 className="text-lg font-semibold text-center mt-2">
                Kidney Doctor
              </h4>
            </div>
            <div className="bg-gray-200 shadow-md rounded-lg p-4">
              <img
                src="https://img.icons8.com/?size=100&id=o7dmrUuJjLt8&format=png&color=40C057"
                alt="Stomach Icon"
                className="rounded-full w-16 h-16 mx-auto"
              />
              <h4 className="text-lg font-semibold text-center mt-2">
                Stomach Doctor
              </h4>
            </div>
          </div>
          <div className="flex items-center justify-center py-0 gap-2 mt-8">
            <img
              src="https://img.icons8.com/?size=100&id=gouCEG68mCdY&format=png&color=EBEBEB"
              alt="FirstDot"
              className="rounded-full w-3 h-3"
            />
            <img
              src="https://img.icons8.com/?size=100&id=Fra0jAwRETVA&format=png&color=228BE6"
              alt="middleDot"
              className="rounded-full w-3 h-3"
            />
            <img
              src="https://img.icons8.com/?size=100&id=gouCEG68mCdY&format=png&color=EBEBEB"
              alt="LastDot"
              className="rounded-full w-3 h-3"
            />
          </div>
          <div className="flex mt-4 bg-white shadow-md rounded-lg p-4 mb-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp-1pEDUAMHHA7hZzYDKHAswGdJ9qTLF-5fujM5rSXX7Bbns2ZQcxeV90&s=10"
              className="rounded-full w-10 h-10"
            />
            <p className="pl-2">
              <span className="text-black font-semibold">Micah Felix</span>{" "}
              <br />
              <span className="flex text-black text-sm">
                <img
                  src="https://img.icons8.com/?size=100&id=60003&format=png&color=FAB005"
                  alt="Start Icon"
                  className="rounded-full w-3 h-3"
                /> 
                4.9 Cardiologist
              </span>
            </p>
          </div>
          <div className="flex mt-4 bg-white shadow-md rounded-lg p-4 mb-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxJq_8C2sZZImIDm-YBOxwjj56jMivBhDBJJR6b0VWifGZvEAVzLGb20P&s=10"
              className="rounded-full w-10 h-10"
            />
            <p className="pl-2">
              <span className="text-black font-semibold">Hulbert Colgate</span>{" "}
              <br />
              <span className="flex text-black text-sm">
                <img
                  src="https://img.icons8.com/?size=100&id=60003&format=png&color=FAB005"
                  alt="Start Icon"
                  className="rounded-full w-3 h-3"
                /> 
                5.0 Dermatologist 
              </span>
            </p>
          </div>
          <HealthFooter />
        </div>
      </section>
    </>
  );
}
