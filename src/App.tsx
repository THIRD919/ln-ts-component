import AboutPet from "./components/about-pet";
import Banner from "./components/banner";
import Footer from "./components/footer";
// import Header from "./components/header";
import Navbar from "./components/navbar";
import News from "./components/news";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <News />
      <AboutPet />
      {/* <Header /> */}
      <hr />
      {/* <h2>Hello</h2> */}
      <hr />
      <Footer />
    </>
  );
}

export default App;
