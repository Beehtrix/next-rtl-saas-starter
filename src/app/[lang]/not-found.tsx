import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-primary text-6xl font-bold">404</p>
      <p className="text-muted-foreground">
        Page not found · <span lang="ar">الصفحة غير موجودة</span>
      </p>
      <Link href="/" className="text-primary text-sm font-medium hover:underline">
        ← Home · الرئيسية
      </Link>
    </main>
  );
}
