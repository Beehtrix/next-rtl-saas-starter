import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { hasRole, requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { listUsers, type User } from "@/lib/users";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dashboard.users.title };
}

const statusStyles: Record<User["status"], string> = {
  active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  invited: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  suspended: "bg-red-500/10 text-red-700 dark:text-red-400",
};

export default async function UsersPage() {
  const { locale, t } = await getDictionary();
  const user = await requireUser(locale);
  const labels = t.dashboard.users;

  if (!hasRole(user, "admin")) {
    return (
      <div className="border-border bg-card mx-auto mt-16 max-w-md rounded-2xl border p-8 text-center">
        <span className="bg-muted text-muted-foreground mx-auto grid size-12 place-items-center rounded-full">
          <Lock className="size-5" />
        </span>
        <h1 className="mt-4 text-lg font-semibold">{labels.noAccessTitle}</h1>
        <p className="text-muted-foreground mt-2 text-sm">{labels.noAccessBody}</p>
      </div>
    );
  }

  const users = await listUsers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{labels.title}</h1>
        <p className="text-muted-foreground mt-1">{labels.subtitle}</p>
      </div>

      <div className="border-border bg-card overflow-x-auto rounded-2xl border">
        <table className="w-full text-sm">
          <thead className="border-border bg-muted/50 text-muted-foreground border-b">
            <tr>
              {[labels.name, labels.email, labels.role, labels.status, labels.joined].map((heading) => (
                <th key={heading} scope="col" className="px-5 py-3 text-start font-medium whitespace-nowrap">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-border divide-y">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-muted/40">
                <td className="px-5 py-3 font-medium whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <span className="bg-primary/10 text-primary grid size-8 place-items-center rounded-full text-xs font-semibold">
                      {u.name[locale].charAt(0)}
                    </span>
                    {u.name[locale]}
                  </div>
                </td>
                <td className="text-muted-foreground px-5 py-3">
                  <bdi dir="ltr">{u.email}</bdi>
                </td>
                <td className="px-5 py-3">{labels.roles[u.role]}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", statusStyles[u.status])}
                  >
                    {labels.statuses[u.status]}
                  </span>
                </td>
                <td className="text-muted-foreground px-5 py-3 whitespace-nowrap">
                  {formatDate(locale, u.joinedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
