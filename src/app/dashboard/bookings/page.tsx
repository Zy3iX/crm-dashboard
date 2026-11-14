'use client'

import { Button } from "@/components/ui/button";
import { DataTableWrapper } from "../clients/data-table-wrapper";

export default function Page(){
    return(
        <main>
            <section>
                <Button size="lg" className="p-5">Create booking</Button>
            </section>
            <section>
                <DataTableWrapper />
            </section>
        </main>
    )
}