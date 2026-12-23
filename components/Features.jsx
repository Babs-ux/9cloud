'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const slides = [
  {
    title: "Tech That Works the Way You Do",
    description:
      "Effortless cloud solutions tailored to your workflow, goals, and budget, so you can focus on your business, not IT.",
    image: "/slide1.jpg",
  },
  {
    title: "Secure, Scalable & Built for You",
    description:
      "Secure, scalable cloud infrastructure built for SMBs --- whether you're managing remote teams or handling sensitive data.",
    image: "/slide2.jpg",
  },
  {
    title: "Seamless Collaboration",
    description:
      "Enable your team to work smarter together with cloud tools designed for productivity and growth.",
    image: "/slide3.jpg",
  },
  {
    title: "Future-Ready Innovation",
    description:
      "Adopt smart innovations that help you stay ahead of the competition and adapt to tomorrow’s challenges.",
    image: "/slide4.jpg",
  },
];

export default function Features() {
  const [index, setIndex] = React.useState(0);
  const delay = 5000; // autoplay interval (ms)
  const apiRef = React.useRef(null);

  // autoplay effect: scrolls to next slide every 5 seconds
  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        const nextIndex = (prev + 1) % slides.length;
        if (apiRef.current) {
          apiRef.current.scrollTo(nextIndex);
        }
        return nextIndex;
      });
    }, delay);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-[#F7FAFD] py-16">
      <div className="max-w-7xl mx-auto px-2 md:px-4">
        <Carousel
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
          setApi={(api) => {
            apiRef.current = api;
            if (!api) return;
            api.on("select", () => {
              setIndex(api.selectedScrollSnap());
            });
          }}
        >
          <CarouselContent>
            {slides.map((slide, i) => (
              <CarouselItem key={i}>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Text */}
                  <div className=" lg:mt-[-100px]"> 
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                      {slide.title}
                    </h2>
                    <p className="mt-4 text-slate-600 text-lg">
                      {slide.description}
                    </p>
                  </div>

                  {/* image */}
                  <div className="relative w-full h-64 sm:h-72 md:h-80 lg:h-96">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover rounded-xl"
                      priority={i === 0}
                    />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Pagination dots */}
          <div className="flex justify-center mt-6 space-x-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setIndex(i);
                  if (apiRef.current) {
                    apiRef.current.scrollTo(i);
                  }
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === index ? "bg-sky-500 w-6 rounded-full" : "bg-slate-300"
                }`}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </section>
  );
}
