"use client";

import AnimatedElement from "@/components/AnimatedElement";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Products() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  
  // Generate array of image numbers from 1 to 20
  const imageNumbers = Array.from({ length: 19 }, (_, i) => i + 1);

  const openModal = (imageNumber: number) => {
    setSelectedImage(imageNumber);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage && selectedImage > 1) {
      setSelectedImage(selectedImage - 1);
    } else if (selectedImage === 1) {
      setSelectedImage(20); // Loop to last image
    }
  };

  const goToNext = () => {
    if (selectedImage && selectedImage < 20) {
      setSelectedImage(selectedImage + 1);
    } else if (selectedImage === 20) {
      setSelectedImage(1); // Loop to first image
    }
  };

  return (
    <DefaultLayout>
      <div className="w-full min-h-screen bg-white px-4 md:px-12 lg:px-18 flex flex-col justify-start pt-[120px] pb-12" style={{
        backgroundImage: "url('/cow.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed"
      }}>
        <div className="absolute inset-0 bg-white/90"></div>
        
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <h1 className="text-2xl leading-tight md:text-3xl lg:text-4xl font-bold">
            Products
          </h1>
          <h3 className="text-xl leading-relaxed mt-1">
            We offer a variety of high-quality cuts, including: Round,
            Entrecôte, Striploin, Brisket, and more.
          </h3>
        </AnimatedElement>
        
        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <p className="text-lg leading-relaxed mt-2">
            Frozen, boneless beef, 100% grass-fed, hormone-free.
            <br />
            Secure packaging, labeled according to international standards,
            ready for export.
          </p>
        </AnimatedElement>

        {/* Image Gallery */}
        <AnimatedElement className="mb-8 w-full">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-8">
            {imageNumbers.map((num) => (
              <div
                key={num}
                className="relative aspect-square cursor-pointer overflow-hidden rounded-lg hover:scale-101 transition-transform duration-300 shadow-md hover:shadow-lg"
                onClick={() => openModal(num)}
              >
                <Image
                  src={`/product/images/${num}.jpeg`}
                  alt={`Product ${num}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                />
              </div>
            ))}
          </div>
        </AnimatedElement>

        <AnimatedElement className="mb-6 max-w-5xl text-left">
          <Link href="/contact">
            <button className="cursor-pointer bg-[var(--southbull-blue)] hover:bg-[var(--southbull-blue)]/80 text-[var(--text-color-light)] transition-all duration-300 px-4 py-2 rounded-md">
              Contact Us
            </button>
          </Link>
        </AnimatedElement>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50" onClick={closeModal}>
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center p-4">
            {/* Close button */}
            <button
              className="cursor-pointer absolute top-4 right-4 text-white text-3xl hover:text-gray-300 z-10"
              onClick={closeModal}
            >
              ×
            </button>

            {/* Previous button */}
            <button
              className="cursor-pointer absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-4xl hover:text-gray-300 z-10"
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
            >
              ‹
            </button>

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <Image
                src={`/product/images/${selectedImage}.jpeg`}
                alt={`Product ${selectedImage}`}
                width={800}
                height={600}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Next button */}
            <button
              className="cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-4xl hover:text-gray-300 z-10"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
            >
              ›
            </button>

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-lg">
              {selectedImage} / {imageNumbers.length}
            </div>
          </div>
        </div>
      )}
    </DefaultLayout>
  );
}
