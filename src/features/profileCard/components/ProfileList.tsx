import { connection } from "next/server";
import { shuffle } from "@/lib/shuffle";
import { profiles } from "../data/profile.data";
import type { Profile } from "../types/profile.type";
import { ProfileCard } from "./ProfileCard";

function renderList(items: readonly Profile[]) {
  return (
    <ul className="grid min-h-352 gap-40 md:grid-cols-3 md:gap-20">
      {items.map((profile) => (
        <li key={profile.id}>
          <ProfileCard {...profile} />
        </li>
      ))}
    </ul>
  );
}

/**
 * 요청마다 서버에서 순서를 섞어 렌더링한다.
 * 클라이언트에서 섞으면 서버 HTML과 순서가 달라 hydration 불일치가 나거나,
 * 마운트 후 순서가 바뀌는 게 눈에 보인다.
 */
export async function ProfileList() {
  await connection(); // 빌드 시 미리 렌더링하지 않고 요청 시점에 섞도록 함
  return renderList(shuffle(profiles));
}

/** 섞기 전 순서가 보이지 않도록, 같은 목록을 숨긴 채로 그려 자리만 잡아둔다 */
export function ProfileListFallback() {
  return (
    <div className="invisible" aria-hidden>
      {renderList(profiles)}
    </div>
  );
}
