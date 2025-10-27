import Image from "next/image";
import { cn } from "@/lib/utils";
import * as runtime from "react/jsx-runtime";

type ComponentsProps = React.HTMLAttributes<HTMLElement>;

const useMDXComponent = (code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

const components = {
  Image,
  p: ({ className, ...props }: ComponentsProps) => (
    <p className={cn("mt-8 text-sm text-muted", className)} {...props} />
  ),
};

interface MdxProps {
  code: string;
}

export function MDXContent({ code }: MdxProps) {
  const Component = useMDXComponent(code);
  return <Component components={components} />;
}
