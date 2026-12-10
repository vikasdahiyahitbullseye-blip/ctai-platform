import Link from "next/link";
import { LoginForm } from "./LoginForm";
import { Mascot } from "@/components/kid";

export default function LoginPage() {
  return (
    <div className="kid">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&display=swap" />
      <main className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-6 flex flex-col items-center text-center">
            <Mascot size={96} />
            <h1 className="mt-2 text-3xl font-extrabold">Welcome back!</h1>
            <p className="mt-1 font-semibold text-muted">Log in to continue your Think Quest</p>
          </div>
          <LoginForm />
          <p className="mt-4 text-center text-sm font-semibold text-muted">Forgot your password? Ask your teacher or school admin.</p>
          <p className="mt-6 text-center"><Link href="/" className="text-sm font-extrabold text-brand hover:underline">← Back to home</Link></p>
        </div>
      </main>
    </div>
  );
}
