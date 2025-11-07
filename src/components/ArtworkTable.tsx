import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

type ArtworkTableProps = {
  data: any[];
  selectedIds: Set<number>;
  onRowSelect: (id: number) => void;
  onRowUnselect: (id: number) => void;
  onPageChange: (page: number) => void;
  totalRecords: number;
  currentPage: number;
};

export default function ArtworkTable({
  data,
  selectedIds,
  onRowSelect,
  onRowUnselect,
  onPageChange,
  totalRecords,
  currentPage
}: ArtworkTableProps) {

  // PrimeReact wants an array of selected row OBJECTS for the current page
  const selectedRows = data.filter(row => selectedIds.has(row.id));

  return (
    <DataTable
      value={data}
      paginator
      rows={12}
      totalRecords={totalRecords}
      first={(currentPage - 1) * 12}
      onPage={(e: any) => onPageChange(e.page + 1)}
      dataKey="id"                       // ✅ IMPORTANT
      selection={selectedRows}           // controlled selection
      onSelectionChange={(e) => {
        // e.value is the full array of selected row objects for THIS page
        const currentlySelectedOnPage = new Set<number>();
        (e.value as any[]).forEach(row => currentlySelectedOnPage.add(row.id));

        // For each row on the CURRENT PAGE, reconcile add/remove
        data.forEach(row => {
          const wasSelected = selectedIds.has(row.id);
          const isSelectedNow = currentlySelectedOnPage.has(row.id);

          if (!wasSelected && isSelectedNow) onRowSelect(row.id);
          if (wasSelected && !isSelectedNow) onRowUnselect(row.id);
        });
      }}
    >
      <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} /> {/* ✅ keep selection here */}
      <Column field="title" header="Title" />
      <Column field="place_of_origin" header="Origin" />
      <Column field="artist_display" header="Artist" />
      <Column field="inscriptions" header="Inscriptions" />
      <Column field="date_start" header="Start" />
      <Column field="date_end" header="End" />
    </DataTable>
  );
}
