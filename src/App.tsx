import AboutPet from "./components/about-pet";
import Banner from "./components/banner";
import ExecutiveMessage from "./components/executive-message";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import News from "./components/news";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <News />
      <ExecutiveMessage />
      <AboutPet />
      <hr />
      <hr />
      <Footer />
    </>
  );
}

export default App;
