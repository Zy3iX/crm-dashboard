import { verifySession } from "@/lib/dal";
import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";

export default async function Page() {
    const session = await verifySession();
    if(session){
        redirect('/dashboard')
    }

  return <main>
    <LoginForm />
  </main>;
}
