import AnimatedElement from "@/components/AnimatedElement";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Image from "next/image";
import Link from "next/link";

export default function Markets() {
  return (
    <DefaultLayout>
      <div
        className="w-full h-screen bg-white px-4 md:px-12 lg:px-18 flex flex-col justify-start pt-[120px]"
        // style={{
        //   backgroundImage: "url('/southbull.png')",
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        //   backgroundRepeat: "no-repeat",
        //   backgroundAttachment: "fixed",
        // }}
      >
        <div className="absolute inset-0 bg-white/20"></div>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <h1 className="text-2xl leading-tight md:text-3xl lg:text-4xl font-bold">
            International Markets
          </h1>
          <h3 className="text-xl leading-relaxed mt-4">
            We export to international markets: China, USA, European Union,
            Israel, among others.
            <br />
            We focus on reliable deliveries and high-quality products for our
            global clients.
          </h3>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <div className="">
            {/* <Image src="/markets.png" alt="Markets" width={1000} height={600} className="w-full h-full object-cover" /> */}
            <Image src="/markets.png" alt="Markets" width={10} height={10} />
          </div>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <Link href="/contact">
            <button className="cursor-pointer mb-4 bg-[var(--southbull-blue)] hover:bg-[var(--southbull-blue)]/80 text-[var(--text-color-light)] transition-all duration-300 px-4 py-2 rounded-md">
              Contact Us
            </button>
          </Link>
        </AnimatedElement>
      </div>
    </DefaultLayout>
  );
}
