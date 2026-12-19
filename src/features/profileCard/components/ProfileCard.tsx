import Image from "next/image";
import type { Profile } from "../types/profile.type";

export function ProfileCard({ id, title, description, href }: Profile) {
  return (
    <article className="flex h-full flex-col">
      <Image
        src={`/assets/${id}.png`}
        alt="" // 바로 아래 제목이 내용을 전달하므로 장식용으로 처리
        width={108}
        height={108}
        preload
        fetchPriority="high"
        className="size-108 rounded-full object-cover"
      />
      <div className="mt-40 flex flex-1 flex-col gap-24">
        <h2 className="typo-heading">{title}</h2>
        <p className="typo-body text-fg-body">{description}</p>
        <a
          href={href}
          className="mt-auto inline-block typo-link text-link transition-colors hover:text-link-hover"
        >
          Learn more
        </a>
      </div>
    </article>
  );
}
