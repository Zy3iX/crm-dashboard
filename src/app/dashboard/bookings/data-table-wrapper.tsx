"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table/data-table";
import { columns } from "./columns";

async function getBookings(): Promise<BookingType[]> {
  const response = await fetch("/api/bookings");

  if (!response.ok) {
    throw new Error(`Could not load bookings (${response.status}).`);
  }

  const bookings: BookingType[] = await response.json();
  if (!Array.isArray(bookings)) {
    throw new Error("The bookings response was not a list.");
  }

  return bookings;
}

export function DataTableWrapper() {
  const { data, error, isError, isPending, refetch } = useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });

  if (isError && data === undefined) {
    return (
      <section className="rounded-md border p-6" role="alert">
        <h2 className="font-semibold">Unable to load bookings</h2>
        <p className="mt-1 text-sm text-muted-foreground">{error.message}</p>
        <Button
          className="mt-4"
          onClick={() => void refetch()}
          disabled={isPending}
        >
          Try again
        </Button>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {isError && (
        <div
          className="flex items-center justify-between gap-4 rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm"
          role="alert"
        >
          <span>Could not refresh bookings. Showing the last loaded data.</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
            disabled={isPending}
          >
            Retry
          </Button>
        </div>
      )}
      <DataTable columns={columns} data={data ?? []} isLoading={isPending} />
    </section>
  );
}
