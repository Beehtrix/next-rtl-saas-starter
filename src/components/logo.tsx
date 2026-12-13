import Link from "next/link";

export function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-semibold tracking-tight">
      <span className="bg-primary text-primary-foreground grid size-8 place-items-center rounded-lg text-sm font-bold">
        ع
      </span>
      <span>
        RTL<span className="text-primary">SaaS</span>
      </span>
    </Link>
  );
}
