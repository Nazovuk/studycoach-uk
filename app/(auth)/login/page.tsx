import Link from "next/link";
import { AuthForm } from "@/components/layout/auth-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">StudyCoach UK</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-muted-foreground">
            Sign in to continue your GCSE and A-Level study plan.
          </p>
        </div>
        <AuthForm mode="login" />
        <p className="mt-6 text-sm text-muted-foreground">
          New here?{" "}
          <Link href="/register" className="font-medium text-primary">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
