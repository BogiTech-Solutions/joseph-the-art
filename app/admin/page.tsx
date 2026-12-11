import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { logoutAdmin } from "@/app/actions/auth";
import { getArtworks } from "@/app/actions/artworks";
import AdminArtworkManager from "@/components/AdminArtworkManager";

async function AdminContent() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/login");
  }

  const artworks = await getArtworks();

  return (
    <>
      <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-white/[0.07] px-6 py-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs text-zinc-400 hover:text-white">
            ← Portfolio
          </Link>
          <span className="font-mono text-sm font-medium text-white">
            Studio Admin
          </span>
        </div>

        <form action={logoutAdmin}>
          <button
            type="submit"
            className="rounded-md border border-white/15 bg-[#2a2a2a] px-3 py-1.5 text-xs text-zinc-200 hover:bg-[#363636]"
          >
            Sign out
          </button>
        </form>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <AdminArtworkManager initialArtworks={artworks} />
      </main>
    </>
  );
}

export default function AdminUploadPage() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-zinc-100">
      <Suspense fallback={<div className="p-6 text-xs text-zinc-400">Checking access...</div>}>
        <AdminContent />
      </Suspense>
    </div>
  );
}