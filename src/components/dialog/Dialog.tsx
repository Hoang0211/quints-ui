import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
} from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CloseIcon } from "../../icons/CloseIcon";
import { cx } from "../../utils/cx";
import "./Dialog.css";

export type DialogProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

// A root of its own, so Object.assign below attaches the sub-components to
// this component rather than onto Radix's exported Root.
const DialogRoot = (props: DialogProps) => <DialogPrimitive.Root {...props} />;

DialogRoot.displayName = "Dialog";

export type DialogTriggerProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>;

export const DialogTrigger = DialogPrimitive.Trigger;

export type DialogCloseProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Close>;

export const DialogClose = DialogPrimitive.Close;

export interface DialogContentProps extends ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> {
  showCloseButton?: boolean;
}

export const DialogContent = forwardRef<
  ComponentRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(({ className, children, showCloseButton = true, ...rest }, ref) => {
  const classes = cx("q-dialog__content", className);

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="q-dialog__overlay" />
      <DialogPrimitive.Content ref={ref} className={classes} {...rest}>
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close className="q-dialog__close" aria-label="Close">
            <CloseIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});

DialogContent.displayName = "Dialog.Content";

export type DialogHeaderProps = HTMLAttributes<HTMLDivElement>;

export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-dialog__header", className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);

DialogHeader.displayName = "Dialog.Header";

export type DialogTitleProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Title>;

export const DialogTitle = forwardRef<ComponentRef<typeof DialogPrimitive.Title>, DialogTitleProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-dialog__title", className);
    return <DialogPrimitive.Title ref={ref} className={classes} {...rest} />;
  },
);

DialogTitle.displayName = "Dialog.Title";

export type DialogDescriptionProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Description>;

export const DialogDescription = forwardRef<
  ComponentRef<typeof DialogPrimitive.Description>,
  DialogDescriptionProps
>(({ className, ...rest }, ref) => {
  const classes = cx("q-dialog__description", className);
  return <DialogPrimitive.Description ref={ref} className={classes} {...rest} />;
});

DialogDescription.displayName = "Dialog.Description";

export type DialogBodyProps = HTMLAttributes<HTMLDivElement>;

export const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-dialog__body", className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);

DialogBody.displayName = "Dialog.Body";

export type DialogFooterProps = HTMLAttributes<HTMLDivElement>;

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-dialog__footer", className);
    return <div ref={ref} className={classes} {...rest} />;
  },
);

DialogFooter.displayName = "Dialog.Footer";

export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Footer: DialogFooter,
  Close: DialogClose,
});
