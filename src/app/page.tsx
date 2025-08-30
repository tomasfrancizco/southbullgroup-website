import DefaultLayout from "@/components/Layouts/DefaultLayout";
import AnimatedElement from "@/components/AnimatedElement";
import Link from "next/link";

export default function Home() {
  return (
    <DefaultLayout>
      <div className="w-full h-screen bg-white px-4 md:px-12 lg:px-18 flex flex-col justify-center">
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <h1 className="text-2xl leading-tight text-gray-900 md:text-3xl lg:text-4xl font-bold">
            SouthBull Uruguay. Premium Angus Beef.
          </h1>
          <h3 className="text-xl leading-relaxed text-gray-700 mt-4">
            We export high-quality Angus beef from Uruguay to the world.
          </h3>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <p className="text-lg leading-relaxed text-gray-700 mt-4">
            100% grass-fed, hormone-free, with full traceability.
            <br />
            Committed to excellence, food safety, and customer satisfaction.
          </p>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <Link href="/contact">
            <button className="cursor-pointer bg-[#013328] hover:bg-[#013328]/80 transition-all duration-300 text-white px-4 py-2 rounded-md">
              Contact Us
            </button>
          </Link>
        </AnimatedElement>
      </div>
    </DefaultLayout>
  );
}
