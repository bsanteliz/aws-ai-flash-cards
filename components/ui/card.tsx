import * as React from "react";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  asChild?: boolean;
};

export function Card({ className = "", children, ...props }: CardProps) {
  return (
    <div
      className={
        "rounded-2xl border border-gray-700 bg-gray-900 text-white shadow " +
        className
      }
      {...props}
    >
      {children}
    </div>
  );
}

export type CardContentProps = React.HTMLAttributes<HTMLDivElement>;

export function CardContent({ className = "", children, ...props }: CardContentProps) {
  return (
    <div className={"p-4 " + className} {...props}>
      {children}
    </div>
  );
}

export default Card;
