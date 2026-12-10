import "./App.css";
import Details from "./components/Details";
import Hero from "./components/Hero";

import Navbar from "./components/Navbar";
function App() {
  return (
    <section>
      <div>
        <Navbar />
        <Hero />
        <Details />
      </div>
    </section>
  );
}

export default App;
