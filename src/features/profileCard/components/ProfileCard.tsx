import Image from "next/image";
import { Profile } from "../types/profile.type";

export function ProfileCard({id, title, description, href}: Profile) {
  return (
    <article>
      <Image
        src={`/assets/${id}.png`}
        alt="profile-image"
        width={108}
        height={108}
        className="size-[108px] rounded-full object-cover"
      />
      <h3 className="mt-10 typo-heading">{title}</h3>
      <p className="mt-6 typo-body text-fg-body">{description}</p>
      <a
        href={href}
        className="mt-6 inline-block typo-link text-link transition-colors hover:text-link-hover"
      >
        Learn more
      </a>
    </article>
  );
}
