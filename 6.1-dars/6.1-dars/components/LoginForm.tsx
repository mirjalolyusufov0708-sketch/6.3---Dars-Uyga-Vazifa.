"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type LoginStep = "credentials" | "verification" | "authenticated";

type ApiResponse = {
  message?: string;
};

export default function LoginForm({
  initiallyAuthenticated,
}: {
  initiallyAuthenticated: boolean;
}) {
  const router = useRouter();
  const [step, setStep] = useState<LoginStep>(
    initiallyAuthenticated ? "authenticated" : "credentials",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submitRequest(
    endpoint: string,
    body: Record<string, string>,
    fallbackMessage: string,
  ) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json()) as ApiResponse;

    if (!response.ok) {
      throw new Error(data.message || fallbackMessage);
    }

    return data;
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      const result = await submitRequest(
        "/api/auth/login",
        { email, password },
        "Kirish amalga oshmadi.",
      );
      setMessage(result.message || "Tasdiqlash kodi emailingizga yuborildi.");
      setStep("verification");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Serverga ulanib bo'lmadi. Qayta urinib ko'ring.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleVerification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      const result = await submitRequest(
        "/api/auth/verify",
        { email, otp },
        "Tasdiqlash amalga oshmadi.",
      );
      setPassword("");
      setOtp("");
      setMessage(result.message || "Tizimga muvaffaqiyatli kirdingiz.");
      setStep("authenticated");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Serverga ulanib bo'lmadi. Qayta urinib ko'ring.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLogout() {
    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      await submitRequest("/api/auth/logout", {}, "Tizimdan chiqib bo'lmadi.");
      setStep("credentials");
      setEmail("");
      setPassword("");
      setOtp("");
      setMessage("Tizimdan muvaffaqiyatli chiqdingiz.");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Serverga ulanib bo'lmadi. Qayta urinib ko'ring.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-indigo-100 sm:p-10">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
          BlogSite
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          {step === "authenticated"
            ? "Xush kelibsiz"
            : step === "verification"
              ? "Emailni tasdiqlash"
              : "Tizimga kirish"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {step === "authenticated"
            ? "Hisobingiz tizimga ulangan."
            : step === "verification"
              ? `${email} manziliga yuborilgan 6 xonali kodni kiriting.`
              : "Davom etish uchun email va parolingizni kiriting."}
        </p>
      </div>

      {step === "credentials" && (
        <form className="space-y-5" onSubmit={handleLogin}>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Email
            <input
              autoComplete="email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@example.com"
              required
              type="email"
              value={email}
            />
          </label>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Parol
            <input
              autoComplete="current-password"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Parolingiz"
              required
              type="password"
              value={password}
            />
          </label>
          <button
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? "Tekshirilmoqda..." : "Kirish"}
          </button>
        </form>
      )}

      {step === "verification" && (
        <form className="space-y-5" onSubmit={handleVerification}>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Tasdiqlash kodi
            <input
              autoComplete="one-time-code"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-xl tracking-[0.4em] outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              inputMode="numeric"
              maxLength={6}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
              pattern="[0-9]{6}"
              placeholder="000000"
              required
              type="text"
              value={otp}
            />
          </label>
          <button
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? "Tasdiqlanmoqda..." : "Tasdiqlash"}
          </button>
          <button
            className="w-full text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-60"
            disabled={isLoading}
            onClick={() => {
              setError("");
              setMessage("");
              setOtp("");
              setStep("credentials");
            }}
            type="button"
          >
            Orqaga qaytish
          </button>
        </form>
      )}

      {step === "authenticated" && (
        <button
          className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading}
          onClick={handleLogout}
          type="button"
        >
          {isLoading ? "Chiqilmoqda..." : "Tizimdan chiqish"}
        </button>
      )}

      {error && (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700" role="status">
          {message}
        </p>
      )}
    </section>
  );
}
