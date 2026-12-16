import React from "react";
import { cva, cx, type VariantProps } from "class-variance-authority";
import { textVariants } from "./text";
import Icon from "./icon";

export const inputTextVariants = cva(
  `
    border-2 border-solid border-gray-400 focus:border-yellow-base
    outline-none border-r-2 border-b-2 rounded-md bg-transparent
    placeholder:text-gray-400
     focus:border-r-2 focus:border-b-2
    motion-safe:transition-all motion-safe:duration-300
    motion-safe:ease-in-out
    pt-2
  `,
  {
    variants: {
      size: {
        md: "pb-2 px-2",
      },
      disabled: {
        true: "pointer-events-none",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  },
);

export const inputTextIconVariants = cva(
  "absolute left-2 top-1/2 -translate-y-1/2 fill-yellow-base pointer-events-none",
  {
    variants: {
      size: {
        md: "w-5 h-5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

interface InputTextProps
  extends
    VariantProps<typeof inputTextVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  icon?: React.ComponentProps<typeof Icon>["svg"];
}

export default function InputText({
  size,
  disabled,
  icon: IconComponent,
  className,
  ...props
}: InputTextProps) {
  return (
    <div className="relative inline-flex w-full">
      {IconComponent && (
        <Icon svg={IconComponent} className={inputTextIconVariants({ size })} />
      )}
      <input
        className={cx(
          inputTextVariants({ size, disabled }),
          textVariants(),
          IconComponent && "pl-9",
          "w-full",
          className,
        )}
        disabled={disabled ?? false}
        {...props}
      />
    </div>
  );
}
