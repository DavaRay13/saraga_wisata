"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface Gallery4Props {
  title?: string;
  description?: string;
  items?: Gallery4Item[];
}

const defaultData: Gallery4Item[] = [
  {
    id: "item-1",
    title: "Rute Jakarta — Bandung",
    description: "Door-to-door shuttle via Tol Purbaleunyi. Penjemputan di seluruh wilayah Jakarta.",
    href: "/booking?origin=Jakarta&destination=Bandung",
    image: "/images/cities/jakarta.jpg",
  },
  {
    id: "item-2",
    title: "Rute Bandung — Soetta",
    description: "Travel bandara cepat & langsung terminal 1, 2, 3 Soekarno-Hatta.",
    href: "/booking?origin=Bandung&destination=Bandara%20Soekarno%20Hatta",
    image: "/images/cities/bandung.jpg",
  },
  {
    id: "item-3",
    title: "Rute Jakarta — Sukabumi",
    description: "Perjalanan nyaman ke Sukabumi via Tol Bocimi bebas macet.",
    href: "/booking?origin=Jakarta&destination=Sukabumi",
    image: "/images/cities/sukabumi.jpg",
  },
  {
    id: "item-4",
    title: "Rute Bogor — Bandung",
    description: "Shuttle travel door-to-door dari Kota Hujan Bogor ke Kota Kembang.",
    href: "/booking?origin=Bogor&destination=Bandung",
    image: "/images/cities/bogor.jpg",
  },
  {
    id: "item-5",
    title: "Rute Bekasi — Soetta",
    description: "Express shuttle Bekasi langsung ke Bandara Soekarno Hatta.",
    href: "/booking?origin=Bekasi&destination=Bandara%20Soekarno%20Hatta",
    image: "/images/cities/bekasi.jpg",
  },
  {
    id: "item-6",
    title: "Rute Bandung — Sukabumi",
    description: "Travel shuttle eksekutif antar kota dengan armada Hiace Premio & Avanza.",
    href: "/booking?origin=Bandung&destination=Sukabumi",
    image: "/images/cities/sukabumi.jpg",
  },
];

const Gallery4 = ({
  title = "Rute Terpopuler",
  description = "Temukan rute travel terlaris kami yang siap mengantar Anda dengan nyaman langsung dari pintu rumah ke kota tujuan.",
  items = defaultData,
}: Gallery4Props) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  return (
    <section className="py-24 bg-warm-50/50">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-end justify-between md:mb-14">
          <div className="flex flex-col gap-3">
            <span className="text-sagara-600 text-xs font-bold uppercase tracking-widest">
              Paling Sering Dipesan
            </span>
            <h2 className="text-3xl font-extrabold md:text-4xl text-warm-900 tracking-tight">
              {title}
            </h2>
            <p className="max-w-lg text-sm text-warm-500">{description}</p>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto border-warm-200 hover:bg-sagara-50 hover:text-sagara-600 hover:border-sagara-200 transition-all rounded-full"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto border-warm-200 hover:bg-sagara-50 hover:text-sagara-600 hover:border-sagara-200 transition-all rounded-full"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent className="ml-0 2xl:ml-[max(8rem,calc(50vw-700px))] 2xl:mr-[max(0rem,calc(50vw-700px))]">
            {items.map((item) => (
              <CarouselItem
                key={item.id}
                className="max-w-[320px] pl-[20px] lg:max-w-[360px]"
              >
                <a href={item.href} className="group rounded-xl block">
                  <div className="group relative h-full min-h-[25rem] max-w-full overflow-hidden rounded-2xl md:aspect-[5/4] lg:aspect-[16/9] border border-warm-200 shadow-md">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Premium Dark Gradient Overlay */}
                    <div className="absolute inset-0 h-full bg-gradient-to-t from-sagara-950 via-sagara-950/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-white">
                      <div className="mb-2 pt-4 text-lg font-bold">
                        {item.title}
                      </div>
                      <div className="mb-4 text-xs text-sagara-200/90 line-clamp-2 leading-relaxed">
                        {item.description}
                      </div>
                      <div className="flex items-center text-xs font-bold text-amber-300">
                        Cari Tiket{" "}
                        <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mt-8 flex justify-center gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              className={`h-2 transition-all rounded-full ${
                currentSlide === index ? "w-6 bg-sagara-600" : "w-2 bg-sagara-200"
              }`}
              onClick={() => carouselApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Gallery4 };
