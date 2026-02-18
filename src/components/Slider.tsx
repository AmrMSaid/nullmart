"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export default function Slider({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  return (
    <Carousel opts={{ loop: true }}>
      <CarouselContent>
        {images?.map((image, index) => (
          <CarouselItem key={index}>
            <Image
              src={image}
              alt={title}
              width={400}
              height={300}
              className="w-full"
              loading="eager"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
