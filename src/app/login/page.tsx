import { verifySession } from "@/lib/dal";
import { redirect } from "next/navigation";
import LoginForm from "./login-form";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

export default async function Page() {
  const session = await verifySession();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="w-full min-h-dvh p-4 flex justify-center items-center flex-col">
      <Suspense fallback={<Spinner className="size-10" />}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
