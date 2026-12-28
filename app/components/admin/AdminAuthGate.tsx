"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { Lock, ShieldAlert, Mail, KeyRound, Loader2, LogOut, Database, CheckCircle2 } from "lucide-react";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/env";

export interface AdminUserSession {
  userId: string;
  email: string;
  role: string;
  mode: "supabase" | "local-preview";
}

interface AdminAuthGateProps {
  children: (props: {
    session: AdminUserSession;
    signOut: () => Promise<void>;
  }) => React.ReactNode;
}

export function AdminAuthGate({ children }: AdminAuthGateProps) {
  const { isConfigured } = getSupabaseConfig();
  const [checking, setChecking] = useState(true);
  const [session, setSession] = useState<AdminUserSession | null>(null);
  const [accessDenied, setAccessDenied] = useState<{
    email: string;
    userId: string;
    reason: string;
  } | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const verifyingRef = useRef<string | null>(null);

  const verifyAdminUser = useCallback(async (userId: string, userEmail: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return false;
    if (verifyingRef.current === userId) return true;
    verifyingRef.current = userId;

    try {
      // 1. Query own admin_users record (enforced by RLS: user_id = auth.uid())
      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id, email, role")
        .eq("user_id", userId)
        .maybeSingle();

      if (!error && data) {
        const role = String(data.role || "").toLowerCase();
        if (role !== "admin") {
          setAccessDenied({
            email: userEmail,
            userId,
            reason: `Account exists in public.admin_users, but role is "${data.role}" instead of "admin".`,
          });
          setSession(null);
          return false;
        }
        setAccessDenied(null);
        setSession({ userId, email: userEmail, role: data.role, mode: "supabase" });
        return true;
      }

      // 2. If table SELECT failed with a Postgres privilege error (e.g. 42501 missing GRANT),
      // verify securely via the SECURITY DEFINER public.is_admin() RPC (still strictly checks auth.uid() in admin_users).
      if (error) {
        const { data: rpcIsAdmin, error: rpcError } = await supabase.rpc("is_admin");
        if (!rpcError && rpcIsAdmin === true) {
          setAccessDenied(null);
          setSession({ userId, email: userEmail, role: "admin", mode: "supabase" });
          return true;
        }

        const detail = error.code
          ? `${error.code}: ${error.message}`
          : error.message || "Query failed.";
        setAccessDenied({
          email: userEmail,
          userId,
          reason: `Could not verify public.admin_users record (${detail}). Run supabase/migrations/002_fix_table_grants.sql in Supabase SQL Editor.`,
        });
        setSession(null);
        return false;
      }

      // 3. No row found matching this authenticated UID
      setAccessDenied({
        email: userEmail,
        userId,
        reason:
          "No matching row found in public.admin_users for this authenticated User ID.",
      });
      setSession(null);
      return false;
    } finally {
      verifyingRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isConfigured) {
      setChecking(false);
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setChecking(false);
      return;
    }

    let mounted = true;
    supabase.auth
      .getSession()
      .then(async ({ data }: { data: { session: Session | null } }) => {
        if (!mounted) return;
        const user = data.session?.user;
        if (user && user.email) {
          await verifyAdminUser(user.id, user.email);
        }
        setChecking(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, newSession: Session | null) => {
        if (event === "INITIAL_SESSION") return;
        const user = newSession?.user;
        if (user && user.email) {
          await verifyAdminUser(user.id, user.email);
        } else {
          setSession(null);
          setAccessDenied(null);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [isConfigured, verifyAdminUser]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setAuthError(null);
    setSubmitting(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user || !data.user.email) {
        setAuthError(error?.message || "Invalid email or password.");
        return;
      }

      const allowed = await verifyAdminUser(data.user.id, data.user.email);
      if (!allowed) {
        setAuthError("Signed in, but admin authorization check failed.");
      }
    } catch {
      setAuthError("Could not sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase && session?.mode === "supabase") {
      await supabase.auth.signOut();
    } else if (supabase && accessDenied) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setAccessDenied(null);
    setPassword("");
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F5FD] text-[#5E14B8]">
        <div className="flex items-center gap-3 text-[14px] font-bold">
          <Loader2 size={20} className="animate-spin" />
          Checking admin session…
        </div>
      </div>
    );
  }

  if (session) {
    return <>{children({ session, signOut: handleSignOut })}</>;
  }

  if (!isConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1B0A38] via-[#2D0F5E] to-[#130529] p-4">
        <div className="w-full max-w-xl bg-white rounded-[28px] p-7 sm:p-9 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-12 rounded-2xl bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center shrink-0">
              <Database size={24} />
            </span>
            <div>
              <h1 className="text-[22px] font-extrabold text-[#15111E] leading-tight">
                Connect Supabase to Activate Cloud Auth
              </h1>
              <p className="text-[12.5px] text-[#665E73]">
                `.env.local` credentials are not set yet.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF7FE] border border-[#EAE0F6] p-4 space-y-2.5 text-[12.5px] text-[#3F374C] leading-relaxed">
            <p className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-[#7016D4] shrink-0 mt-0.5" />
              <span>
                <strong>Step 1:</strong> Copy <code className="bg-white px-1.5 py-0.5 rounded border">.env.example</code> to{" "}
                <code className="bg-white px-1.5 py-0.5 rounded border">.env.local</code> and add your Supabase URL &amp; Anon Key.
              </span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-[#7016D4] shrink-0 mt-0.5" />
              <span>
                <strong>Step 2:</strong> Run <code className="bg-white px-1.5 py-0.5 rounded border">001_fiction_studio_admin.sql</code> in Supabase SQL Editor.
              </span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-[#7016D4] shrink-0 mt-0.5" />
              <span>
                <strong>Step 3:</strong> Create your Email + Password user and add them to <code className="bg-white px-1.5 py-0.5 rounded border">public.admin_users</code>.
              </span>
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() =>
                setSession({
                  userId: "local-preview",
                  email: "local-preview@fictionstudio",
                  role: "admin",
                  mode: "local-preview",
                })
              }
              className="btn-purple flex-1 text-white text-[13.5px] font-bold py-3 rounded-full cursor-pointer"
            >
              Open Local Mode (Export / Preview)
            </button>
            <Link
              href="/"
              className="btn-outline px-6 py-3 rounded-full text-[13.5px] font-semibold text-[#1D162B] text-center"
            >
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (accessDenied) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1B0A38] via-[#2D0F5E] to-[#130529] p-4">
        <div className="w-full max-w-md bg-white rounded-[28px] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-center">
          <span className="w-14 h-14 mx-auto rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
            <ShieldAlert size={28} />
          </span>
          <h1 className="text-[22px] font-extrabold text-[#15111E]">
            Access Denied
          </h1>
          <p className="text-[13px] text-[#665E73] mt-2 leading-relaxed">
            <strong>{accessDenied.email}</strong> is signed in.
          </p>
          <p className="text-[12px] text-[#4C4458] bg-[#FAF7FE] border border-[#EAE0F6] rounded-xl px-3.5 py-2.5 mt-3 text-left leading-relaxed">
            {accessDenied.reason}
          </p>
          <p className="text-[11px] text-[#7D738E] mt-2 font-mono break-all">
            UID: {accessDenied.userId}
          </p>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="mt-6 btn-purple w-full text-white text-[14px] font-bold py-3 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1B0A38] via-[#2D0F5E] to-[#130529] p-4">
      <div className="w-full max-w-md bg-white rounded-[28px] p-7 sm:p-9 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="text-center mb-6">
          <span className="w-14 h-14 mx-auto rounded-2xl bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center mb-3.5">
            <Lock size={26} />
          </span>
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#7016D4] uppercase">
            Fiction Studio
          </p>
          <h1 className="text-[24px] font-extrabold text-[#15111E] tracking-[-0.02em] mt-1">
            Admin Login
          </h1>
          <p className="text-[13px] text-[#665E73] mt-1">
            Sign in with your authorized administrator credentials.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[12px] font-bold text-[#2E263D] mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C829D]"
              />
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your admin email"
                className="w-full rounded-xl border border-[#DFD6EC] pl-10 pr-4 py-3 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-[#2E263D] mb-1.5">
              Password
            </label>
            <div className="relative">
              <KeyRound
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C829D]"
              />
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DFD6EC] pl-10 pr-4 py-3 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
              />
            </div>
          </div>

          {authError && (
            <p className="text-[12px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-purple w-full text-white text-[14px] font-bold py-3.5 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            Sign In Securely
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-[12.5px] font-semibold text-[#6E647F] hover:text-[#7016D4]"
          >
            ← Back to Fiction Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
