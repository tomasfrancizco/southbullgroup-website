import AnimatedElement from "@/components/AnimatedElement";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";
import Image from "next/image";

export default function Certifications() {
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
            Our Certifications
          </h1>
          <h3 className="text-xl leading-relaxed mt-4">
            EU-approved facilities
            <br />
            HACCP compliance
            <br />
            Halal beef available upon request
            <br />
            Full traceability from farm to delivery
          </h3>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <Link href="/contact">
            {/* icons */}
            <div className="flex items-center gap-2">
              <Image
                src="/eu-logo.png"
                alt="EU"
                width={100}
                height={100}
                className="w-10 h-10"
              />
              <Image
                src="/haccp-logo.png"
                alt="HACCP"
                width={100}
                height={100}
                className="w-10 h-10"
              />
              <Image
                src="/halal-logo.png"
                alt="Halal"
                width={100}
                height={100}
                className="w-10 h-10"
              />
              <Image
                src="/traceability-logo.png"
                alt="Traceability"
                width={100}
                height={100}
                className="w-10 h-10"
              />
            </div>
          </Link>
        </AnimatedElement>
      </div>
    </DefaultLayout>
  );
}

// EU-approved facilities
// HACCP compliance
// Halal beef available upon request
// Full traceability from farm to delivery
