import Link from "next/link";
import { AuthForm } from "@/components/layout/auth-form";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">StudyCoach UK</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-2 text-muted-foreground">
            Start with GCSE AQA content and build towards A-Level readiness.
          </p>
        </div>
        <AuthForm mode="register" />
        <p className="mt-6 text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
