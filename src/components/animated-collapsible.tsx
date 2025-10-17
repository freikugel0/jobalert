import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

type AnimatedCollapsibleProps = {
  trigger: React.ReactNode;
} & React.ComponentProps<typeof Collapsible>;

const AnimatedCollapsible = ({
  trigger,
  children,
  ...props
}: AnimatedCollapsibleProps) => {
  return (
    <Collapsible
      {...props}
      className={cn(
        "flex w-full flex-col gap-2 border p-4 rounded-lg",
        props.className,
      )}
    >
      <CollapsibleTrigger asChild className="hover:cursor-pointer">
        {trigger}
      </CollapsibleTrigger>

      <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down flex flex-col gap-2 overflow-hidden transition-all duration-300">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
};

export default AnimatedCollapsible;
