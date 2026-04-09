import * as React from "react";

export type CardContainerProps = React.HTMLAttributes<HTMLDivElement>;
export type CardBodyProps = React.HTMLAttributes<HTMLDivElement>;
export type CardItemProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Optional depth hint for 3D libraries; ignored in this lightweight implementation */
  translateZ?: number | string;
  as?: React.ElementType;
};

/**
 * Lightweight, build-safe 3D card primitives.
 * These components intentionally avoid any runtime-only dependencies.
 */
export function CardContainer({ className, ...props }: CardContainerProps) {
  return <div className={className} {...props} />;
}

export function CardBody({ className, ...props }: CardBodyProps) {
  return <div className={className} {...props} />;
}

export function CardItem({ as, className, translateZ: _translateZ, ...props }: CardItemProps) {
  const Comp = (as ?? "div") as React.ElementType;
  return <Comp className={className} {...props} />;
}
