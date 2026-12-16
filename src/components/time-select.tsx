import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import Text from "./text";

export const timeSelectVariants = cva(
  `
    inline-flex items-center justify-center
    border transition cursor-pointer rounded
  `,
  {
    variants: {
      size: {
        md: "h-10 w-[78.5px]",
      },
      selected: {
        true: " border-solid border-yellow-base text-gray-800 bg-yellow-base ",
        false:
          "bg-gray-600 border-solid border-gray-400 text-gray-200 hover:border-solid hover:border-yellow-base hover:text-gray-100",
      },
      disabled: {
        true: "pointer-events-none",
        false: "",
      },
    },
    compoundVariants: [
      {
        disabled: true,
        className:
          "bg-transparent border-dashed border-gray-500 text-gray-500 hover:border-dashed hover:border-gray-500 hover:text-gray-500",
      },
    ],
    defaultVariants: {
      size: "md",
      selected: false,
      disabled: false,
    },
  },
);

interface TimeSelectProps
  extends
    Omit<React.ComponentProps<"button">, "disabled" | "size">,
    VariantProps<typeof timeSelectVariants> {
  disabled?: boolean;
}

export default function TimeSelect({
  size,
  selected,
  disabled,
  className,
  children,
  ...props
}: TimeSelectProps) {
  return (
    <button
      type="button"
      disabled={disabled ?? false}
      aria-pressed={selected ?? false}
      className={timeSelectVariants({ size, selected, disabled, className })}
      {...props}
    >
      <Text variant="body-md" className="text-inherit">
        {children}
      </Text>
    </button>
  );
}
