import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cx } from "../../utils/cx";
import "./Tabs.css";

export type TabsProps = ComponentPropsWithoutRef<typeof TabsPrimitive.Root>;

// A root of its own, so Object.assign below attaches the sub-components to
// this component rather than onto Radix's exported Root.
const TabsRoot = forwardRef<ComponentRef<typeof TabsPrimitive.Root>, TabsProps>((props, ref) => (
  <TabsPrimitive.Root ref={ref} {...props} />
));

TabsRoot.displayName = "Tabs";

export type TabsSize = "sm" | "md";

export interface TabsListProps extends ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  size?: TabsSize;
}

export const TabsList = forwardRef<ComponentRef<typeof TabsPrimitive.List>, TabsListProps>(
  ({ size = "md", className, ...rest }, ref) => {
    const classes = cx("q-tabs__list", `q-tabs__list--${size}`, className);
    return <TabsPrimitive.List ref={ref} className={classes} {...rest} />;
  },
);

TabsList.displayName = "Tabs.List";

export type TabsTriggerProps = ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>;

export const TabsTrigger = forwardRef<ComponentRef<typeof TabsPrimitive.Trigger>, TabsTriggerProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-tabs__trigger", className);
    return <TabsPrimitive.Trigger ref={ref} className={classes} {...rest} />;
  },
);

TabsTrigger.displayName = "Tabs.Trigger";

export type TabsContentProps = ComponentPropsWithoutRef<typeof TabsPrimitive.Content>;

export const TabsContent = forwardRef<ComponentRef<typeof TabsPrimitive.Content>, TabsContentProps>(
  ({ className, ...rest }, ref) => {
    const classes = cx("q-tabs__content", className);
    return <TabsPrimitive.Content ref={ref} className={classes} {...rest} />;
  },
);

TabsContent.displayName = "Tabs.Content";

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});
