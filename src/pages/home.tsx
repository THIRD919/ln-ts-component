import AboutPet from "../components/about-pet";
import Banner from "../components/banner";
import ExecutiveMessage from "../components/executive-message";
import LogoHeader from "../components/logo-header";
import News from "../components/news";

export default function Home() {
  return (
    <>
        <Banner />
        <LogoHeader />
        <News />
        <ExecutiveMessage />
        <AboutPet />
    </>
  )
}
