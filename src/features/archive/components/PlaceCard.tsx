import Image from "next/image";
import type { Place } from "../types/place.type";

export function PlaceCard({ country, name, year, image, description }: Place) {
  return (
    <article className="relative flex h-full min-h-415 flex-col rounded-card bg-card px-20 pt-15 pb-23">
      <header className="flex items-baseline justify-between gap-12 typo-place-title">
        <h3 className="font-bold">
          {country}, {name}
        </h3>
        <p className="shrink-0">
          <span className="sr-only">Built in </span>
          {year}
        </p>
      </header>
      <div className="relative mt-9 aspect-place overflow-hidden rounded-thumb">
        <Image
          src={image}
          alt={`${name} in ${country}`}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          draggable={false}
          className="object-cover"
        />
      </div>
      <p className="mt-20 line-clamp-6 typo-place-body">{description}</p>
    </article>
  );
}
