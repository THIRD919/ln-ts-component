import { Routes, Route } from "react-router";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import History from "./pages/about/history";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about/history" element={<History />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;