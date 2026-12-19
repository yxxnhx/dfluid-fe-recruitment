import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const inputWrapperVariants = cva(
  cn(
    "flex h-50 items-center rounded-input border border-on-image bg-input-bg backdrop-blur-input transition-colors",
    // 에러 상태: aria-invalid와 스타일을 연결해 접근성 속성과 화면이 항상 일치
    'has-[input[aria-invalid="true"]]:border-invalid',
  ),
  {
    variants: {
      valid: {
        true: "border-valid",
        false: "",
      },
    },
    defaultVariants: {
      valid: false,
    },
  },
);

export type TextInputProps = Omit<
  React.ComponentProps<"input">,
  "prefix" | "className"
> &
  VariantProps<typeof inputWrapperVariants> & {
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    classNames?: {
      wrapper?: string;
      input?: string;
    };
  };

export function TextInput({
  valid,
  prefix,
  suffix,
  classNames,
  ...restProps
}: TextInputProps) {
  return (
    <div className={cn(inputWrapperVariants({ valid }), classNames?.wrapper)}>
      {prefix}
      <input
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent pl-13 typo-control text-on-image outline-none placeholder:text-on-image",
          classNames?.input,
        )}
        {...restProps}
      />
      {suffix}
    </div>
  );
}
