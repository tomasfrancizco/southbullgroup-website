import AnimatedElement from "@/components/AnimatedElement";
import DefaultLayout from "@/components/Layouts/DefaultLayout";

export default function AboutUs() {
  return (
    <DefaultLayout>
      <div
        className="w-full h-screen bg-white px-4 md:px-12 lg:px-18 flex flex-col justify-start pt-[120px]"
        // style={{
        //   backgroundImage: "url('/southbull.png')",
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        //   backgroundRepeat: "no-repeat",
        //   backgroundAttachment: "fixed"
        // }}
      >
        <div className="absolute inset-0 bg-white/20"></div>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <h1 className="text-2xl leading-tight md:text-3xl lg:text-4xl font-bold">
            About South Bull Uruguay
          </h1>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <p className="text-lg leading-relaxed mt-4">
            SouthBull Uruguay is a premium Angus beef producer and exporter,
            with EU-approved facilities.
            <br />
            Our cattle are raised on natural pastures, ensuring flavor, texture,
            and quality.
            <br />
            From farm to delivery, we guarantee traceability and compliance with
            the highest international standards.
          </p>
        </AnimatedElement>
      </div>
    </DefaultLayout>
  );
}
