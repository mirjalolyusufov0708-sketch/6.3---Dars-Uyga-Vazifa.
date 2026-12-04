import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { getCurrentUser } from "@/lib/auth";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="w-full max-w-md animate-pulse rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-indigo-100">
            <div className="mx-auto h-8 w-40 rounded bg-slate-200" />
            <div className="mt-8 h-12 rounded-xl bg-slate-100" />
            <div className="mt-4 h-12 rounded-xl bg-slate-100" />
          </div>
        }
      >
        <LoginContent />
      </Suspense>
    </main>
  );
}

async function LoginContent() {
  const user = await getCurrentUser();

  return <LoginForm initiallyAuthenticated={Boolean(user)} />;
}
