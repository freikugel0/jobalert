import { cn } from "@/lib/utils";
import Image from "next/image";

export function Brand({
  size,
  className,
}: { size: number } & Pick<React.ComponentProps<typeof Image>, "className">) {
  return (
    <Image
      src={"/jobalert.png"}
      alt="JobAlert"
      width={size}
      height={size}
      className={cn("grayscale", className)}
    />
  );
}
