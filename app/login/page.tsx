"use client";

import { Suspense, useActionState } from "react";
import Link from "next/link";
import { loginAdmin } from "@/app/actions/auth";

const initialState = { error: null as string | null };

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAdmin, initialState);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0d0d0d] px-6 text-zinc-100">
      <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#141414] p-6">
        <p className="font-script text-2xl text-zinc-300">Studio Access</p>
        <h1 className="mt-1 font-mono text-xl font-medium text-white">
          Admin Sign In
        </h1>

        <form action={formAction} className="mt-6 space-y-4">
          <div>
            <label htmlFor="password" className="block text-xs text-zinc-400">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="mt-1 w-full rounded-md border border-white/15 bg-[#0d0d0d] px-3 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
            />
          </div>

          {state.error && (
            <p className="text-xs text-red-400">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md border border-white/20 bg-[#2a2a2a] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#363636] disabled:opacity-50"
          >
            {isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link href="/" className="text-xs text-zinc-400 hover:text-white">
            ← Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}