// 클라이언트 번들에 들어가므로 트리 셰이킹이 되는 zod/mini를 쓴다
import * as z from "zod/mini";

export const newsletterSchema = z.object({
  email: z.email({ error: "Please enter a valid email!" }),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;
