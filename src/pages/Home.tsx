const Home = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-[600px] relative mb-5">
        {/* Top Badge */}
        <div className="absolute right-0 top-0 bg-[linear-gradient(to_right,hsl(0_0%_20%)_0%,hsl(0_0%_13%)_51%,hsl(0_0%_0%)_100%)] px-3 py-2 rounded-tl-sm rounded-bl-sm text-bappam-yellow text-xs tracking-wider">
          ibomma.edu
        </div>

        {/* Content Box */}
        <div className="bg-[linear-gradient(to_right,hsl(0_0%_20%)_0%,hsl(0_0%_13%)_51%,hsl(0_0%_0%)_100%)] rounded-sm shadow-[0_0_8px_hsl(0_0%_2%)] p-8 flex flex-col items-center">
          {/* Logo */}
          <div className="my-5">
            <h1 className="text-bappam-yellow text-3xl tracking-wide">ibomma.edu</h1>
          </div>

          {/* Subtitle */}
          <h2 className="text-foreground text-base tracking-widest font-normal mb-6 text-center">
            100% Ethical Hacking Education
          </h2>

          {/* Enter Button */}
          <div className="w-full flex justify-center mb-4">
            <a
              href="/courses"
              className="bg-bappam-yellow text-black px-5 py-2.5 rounded tracking-widest text-base font-normal transition-all hover:opacity-90 inline-block w-[150px] text-center no-underline"
            >
              ENTER ACADEMY
            </a>
          </div>

          {/* Description */}
          <div className="text-center max-w-[90%] mx-auto mt-4">
            <p className="text-foreground text-xs leading-relaxed">
              Learn ethical hacking, cybersecurity, networking and Linux from expert instructors.{" "}
              <span className="inline sm:block">100% legal training.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-foreground text-xs text-center tracking-widest">
        © 2025 ibomma.edu. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
