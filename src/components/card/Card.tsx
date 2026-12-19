import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Card.css";

export type CardVariant = "elevated" | "outlined" | "flat";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const CardRoot = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "elevated", className, ...rest }, ref) => {
    const classes = cx("q-card", `q-card--${variant}`, className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);
CardRoot.displayName = "Card";

export type CardHeaderProps = HTMLAttributes<HTMLDivElement>;

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-card__header", className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);
CardHeader.displayName = "Card.Header";

export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-card__title", className);
    return <h3 ref={ref} className={classes} {...rest} />;
  },
);
CardTitle.displayName = "Card.Title";

export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-card__description", className);
    return <p ref={ref} className={classes} {...rest} />;
  },
);
CardDescription.displayName = "Card.Description";

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-card__content", className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);
CardContent.displayName = "Card.Content";

export type CardFooterProps = HTMLAttributes<HTMLDivElement>;

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-card__footer", className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);
CardFooter.displayName = "Card.Footer";

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});
