import AnimatedElement from "@/components/AnimatedElement";
import DefaultLayout from "@/components/Layouts/DefaultLayout";

export default function AboutUs() {
  return (
    <DefaultLayout>
      <div className="w-full h-screen bg-white px-4 md:px-12 lg:px-18 flex flex-col justify-start pt-[150px]">
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <h1 className="text-2xl leading-tight text-gray-900 md:text-3xl lg:text-4xl font-bold">
            About South Bull Uruguay
          </h1>
        </AnimatedElement>
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <p className="text-lg leading-relaxed text-gray-700 mt-4">
            SouthBull Uruguay is a premium Angus beef producer and exporter, with EU-approved facilities.
            <br />
            Our cattle are raised on natural pastures, ensuring flavor, texture, and quality.
            <br />
            From farm to delivery, we guarantee traceability and compliance with the highest international standards.
          </p>
        </AnimatedElement>
        
      </div>
    </DefaultLayout>
  );
}