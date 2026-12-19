import Image from "next/image";
import { Profile } from "../types/profile.type";

export function ProfileCard({ id, title, description, href }: Profile) {
  return (
    <article>
      <Image
        src={`/assets/${id}.png`}
        alt="profile-image"
        width={108}
        height={108}
        className="size-108 rounded-full object-cover"
      />
      <div className="mt-40 flex flex-col gap-24">
        <h3 className="typo-heading">{title}</h3>
        <p className="typo-body text-fg-body">{description}</p>
        <a
          href={href}
          className="inline-block typo-link text-link transition-colors hover:text-link-hover"
        >
          Learn more
        </a>
      </div>
    </article>
  );
}
