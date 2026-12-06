"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "@/components/data-table/data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, BookingType>();

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "Tour title",
  }),
  columnHelper.accessor("startLocation", {
    header: "Start location",
  }),
  columnHelper.accessor("endLocation", {
    header: "End location",
  }),
  columnHelper.accessor("guide", {
    header: "Guide",
  }),
  columnHelper.accessor("date", {
    header: "Date",
  }),
  columnHelper.accessor("price", {
    header: "Price",
  }),
  columnHelper.accessor("activeManager", {
    header: "Manager",
  }),
]);
