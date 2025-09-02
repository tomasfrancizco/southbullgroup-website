import DefaultLayout from "@/components/Layouts/DefaultLayout";
import AnimatedElement from "@/components/AnimatedElement";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <DefaultLayout>
      <div
        className="w-full h-screen pt-[100px] bg-white px-4 md:px-12 lg:px-18 flex flex-col justify-center relative"
        // style={{
        //   backgroundImage: "url('/southbull.png')",
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        //   backgroundRepeat: "no-repeat",
        //   backgroundAttachment: "fixed",
        // }}
      >
        {/* Background fade overlay */}
        <div className="absolute inset-0 bg-white/20"></div>
        
        {/* Content wrapper to ensure it's above the overlay */}
        <div className="relative z-10 w-full"
        >
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <div className="mb-6 h-20 w-20 overflow-hidden rounded-full md:h-24 md:w-24">
            <Image
              src="/big-logo.png"
              alt="SouthBull Uruguay"
              width={96}
              height={96}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <h1 className="text-2xl leading-tight md:text-3xl lg:text-4xl font-bold">
            SouthBull Uruguay. Premium Angus Beef.
          </h1>
          <h3 className="text-xl leading-relaxed mt-4">
            We export high-quality Angus beef from Uruguay to the world.
          </h3>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <p className="text-lg leading-relaxed mt-4">
            100% grass-fed, hormone-free, with full traceability.
            <br />
            Committed to excellence, food safety, and customer satisfaction.
          </p>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <Link href="/contact">
            <button className="cursor-pointer bg-[var(--southbull-blue)] hover:bg-[var(--southbull-blue)]/80 text-[var(--text-color-light)] transition-all duration-300 px-4 py-2 rounded-md">
              Contact Us
            </button>
          </Link>
        </AnimatedElement>
        </div>
      </div>
    </DefaultLayout>
  );
}
