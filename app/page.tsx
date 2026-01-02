import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Birds from './components/Birds';
import Clouds from './components/Clouds';

export default function Home() {
  return (
    <main className="relative min-h-[110vh] w-screen overflow-x-hidden bg-[#EAF4FF]">
      <Navbar />
      
      <div className="relative h-full flex items-center pt-16 justify-center">
        <Hero />
      </div>
      
      <Birds />
      
      <div className="absolute bottom-0 left-0 right-0 h-full pointer-events-none">
        <Clouds />
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#000] text-sm z-30 pointer-events-none opacity-80">
        <span>Scroll to learn more</span>
        <div className="animate-bounce">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M1 4L6 9L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </main>
  );
}
