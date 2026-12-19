"use client";

import { useId } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

import { useNewsletterForm } from "../hooks/useNewsletterForm";
import { TextInput } from "./TextInput";

export function NewsletterForm() {
  const id = useId();
  const inputId = `${id}-email`;
  const messageId = `${id}-message`;

  const { emailField, status, error, subscribed, onSubmit } =
    useNewsletterForm();
  const isInvalid = status === "invalid";

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-16">
      <label htmlFor={inputId} className="block typo-label text-on-image">
        Subscribe to our newsletter
      </label>

      <div className="flex flex-col gap-6">
        <TextInput
          {...emailField}
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Enter your email"
          aria-invalid={isInvalid}
          aria-describedby={messageId}
          valid={status === "valid"}
          suffix={
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-full w-56 shrink-0 items-center justify-center"
            >
              <Image
                src="/assets/icon-send.png"
                alt=""
                width={32}
                height={32}
                className={cn(
                  "size-32 transition-opacity",
                  isInvalid && "opacity-40",
                )}
              />
            </button>
          }
        />

        {/* 오류·완료 메시지를 스크린 리더가 읽도록 영역을 항상 두고 내용만 바꾼다 */}
        <p
          id={messageId}
          aria-live="polite"
          className={`min-h-24 text-left typo-control ${isInvalid ? "text-invalid" : "text-valid"}`}
        >
          {error ?? (subscribed && "Thanks for subscribing!")}
        </p>
      </div>
    </form>
  );
}
