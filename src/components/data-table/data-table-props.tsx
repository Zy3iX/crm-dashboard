import type { ColumnDef, RowData } from "@tanstack/react-table";
import type { DataTableFeatures } from "./data-table-features";

export interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData>[];
  data: TData[];
  isLoading?: boolean;
}
