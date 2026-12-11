import "./App.css";
import Details from "./components/Details";
import Hero from "./components/Hero";
import HealthNavBar from "./components/HealthNavBar";
import Navbar from "./components/Navbar";
import Toggle from "./components/Toggle";
import HealthHero from "./components/HealthHero";
function App() {
  return (
    <section>
      <div>
        <HealthNavBar />
        <HealthHero />
      </div>
    </section>
  );
}

export default App;
