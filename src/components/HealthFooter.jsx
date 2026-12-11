export default function HealthFooter() {
  return (
    <>
      <nav className="flex fixed bottom-0 inset-x-0 justify-between bg-white px-5">
        <div className="flex flex-col items-center">
          <img
            src="https://img.icons8.com/?size=100&id=NCBQXtIoLW5i&format=png&color=22C3E6"
            alt="Home icon"
            className="w-10 h-10"
          />
          <span className="text-cyan-400">Home</span>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="https://img.icons8.com/?size=100&id=48367&format=png&color=000000"
            alt="Bookmark icon"
            className="w-10 h-10"
          />
          <span>Bookmark</span>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="https://cdn.iconscout.com/icon/premium/png-256-thumb/status-logo-icon-svg-download-png-8294508.png?f=webp&w=128"
            alt="History Icon"
            className="w-10 h-10"
          />
          <span>History</span>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="https://img.icons8.com/?size=100&id=JOzPdFXJKESy&format=png&color=000000"
            alt="Profile icon"
            className="w-10 h-10"
          />
          <span>Me</span>
        </div>
      </nav>
    </>
  );
}
