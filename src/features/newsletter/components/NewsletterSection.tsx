import { Suspense } from "react";

import { BackgroundImage } from "@/features/background/components/BackgroundImage";

import { NewsletterForm } from "./NewsletterForm";

export function NewsletterSection() {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="relative isolate flex min-h-740 flex-col overflow-hidden bg-neutral-800 text-center"
    >
      <Suspense fallback={null}>
        <BackgroundImage />
      </Suspense>
      <div className="absolute inset-0 bg-overlay" aria-hidden />

      <div className="relative page-container flex flex-1 flex-col justify-between gap-106 pt-152 pb-160">
        {/* 위쪽 묶음 */}
        <div>
          <h2 id="newsletter-title" className="typo-heading text-on-image">
            Sed ut perspiciatis unde omnis
          </h2>
          <p className="mt-23 typo-body text-on-image-body">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form, by injected
            humour, or randomised words which don&apos;t look even slightly
            believable. If you are going to use a passage of Lorem Ipsum, you
            need to be sure there isn&apos;t anything embarrassing hidden in the
            middle of text. All the Lorem Ipsum generators on the Internet tend
            to repeat predefined chunks as necessary.
          </p>
          <hr className="my-32 border-on-image-divider" />
          <p className="typo-caption text-on-image-sub">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore.
          </p>
        </div>

        {/* 아래쪽 폼 */}
        <div className="mx-auto w-full max-w-form">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
