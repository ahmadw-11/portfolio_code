import Image from "next/image";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import About from "./components/About";
export default function Home() {
  return (
    <div>
      <main className="flex min-h-screen flex-col bg-gradient-to-r to-[#111444] via-[#0da88e]" >
       <Navbar />
       <div className="container mt-24 mx-auto px-14 py-2">
        <HeroSection/>
        <About/>
       </div>
      </main>
    </div>
  );
}
