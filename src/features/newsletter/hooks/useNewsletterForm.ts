import { useState } from "react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  newsletterSchema,
  type NewsletterValues,
} from "../schemas/newsletter.schema";

export type NewsletterStatus = "idle" | "valid" | "invalid";

/** 오류가 있으면 invalid, 형식이 맞으면 valid, 그 외(입력 전·입력 중)는 idle */
function getStatus(hasError: boolean, isValid: boolean): NewsletterStatus {
  if (hasError) return "invalid";
  if (isValid) return "valid";
  return "idle";
}

export function useNewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  const { control, register, handleSubmit, reset, formState } =
    useForm<NewsletterValues>({
      resolver: zodResolver(newsletterSchema),
      mode: "onTouched", // 오류는 입력창을 벗어난 뒤부터 표시
      defaultValues: { email: "" },
    });

  const error = formState.errors.email?.message;

  // 벗어나기 전이라도 올바른 형식이 되면 바로 초록색으로 알려줌
  const email = useWatch({ control, name: "email" });
  const isValid = newsletterSchema.shape.email.safeParse(email).success;
  const status = getStatus(Boolean(error), isValid);

  const onValid: SubmitHandler<NewsletterValues> = () => {
    setSubscribed(true); // 구독 API가 없어 성공 상태만 표시
    reset();
  };

  return {
    // 다시 입력하기 시작하면 완료 문구를 지움
    emailField: register("email", { onChange: () => setSubscribed(false) }),
    status,
    error,
    subscribed,
    onSubmit: handleSubmit(onValid),
  };
}
