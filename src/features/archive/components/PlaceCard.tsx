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
          // 카드 폭 min(400px, 85vw)에서 좌우 여백 40px을 뺀 값. 85vw가 400px이 되는 지점이 471px이다
          sizes="(min-width: 471px) 360px, calc(85vw - 40px)"
          draggable={false}
          className="object-cover"
        />
      </div>
      <p className="mt-20 line-clamp-6 typo-place-body">{description}</p>
    </article>
  );
}
