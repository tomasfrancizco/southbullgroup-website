import AnimatedElement from "@/components/AnimatedElement";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";

export default function Products() {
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
            Products
          </h1>
          <h3 className="text-xl leading-relaxed mt-4">
            We offer a variety of high-quality cuts, including: Round,
            Entrecôte, Striploin, Brisket, and more.
          </h3>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <p className="text-lg leading-relaxed mt-4">
            Frozen, boneless beef, 100% grass-fed, hormone-free.
            <br />
            Secure packaging, labeled according to international standards,
            ready for export.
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
    </DefaultLayout>
  );
}
