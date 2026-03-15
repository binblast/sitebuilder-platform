import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");

  return (
    <div className="min-h-screen bg-brand-50">
      <header className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/dashboard" className="text-lg font-bold text-brand-700">
            SiteForge
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/dashboard" className="text-brand-600 hover:text-brand-800">
              My sites
            </Link>
            <Link href="/dashboard/templates" className="text-brand-600 hover:text-brand-800">
              Templates
            </Link>
            <Link href="/dashboard/plans" className="text-brand-600 hover:text-brand-800">
              Plans
            </Link>
            <span className="text-sm text-brand-600">{session.user.email}</span>
            <Link href="/api/auth/signout" className="text-sm text-brand-600 hover:underline">
              Sign out
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-8">{children}</main>
    </div>
  );
}
