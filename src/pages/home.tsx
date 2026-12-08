import AboutPet from "../components/about-pet";
import Banner from "../components/banner";
import ExecutiveMessage from "../components/executive-message";
import News from "../components/news";

export default function Home() {
  return (
    <>
        <Banner />
        <News />
        <ExecutiveMessage />
        <AboutPet />
        <hr />
        <hr />
    </>
  )
}
