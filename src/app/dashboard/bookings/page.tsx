'use client'

import { Button } from "@/components/ui/button";
import { DataTableWrapper } from "./data-table-wrapper";

export default function Page(){
    return(
        <main className="w-full h-screen flex flex-col gap-8">
            <section>
                <Button size="lg" className="p-5">Create booking</Button>
            </section>
            <section className="">
                <DataTableWrapper />
            </section>
        </main>
    )
}