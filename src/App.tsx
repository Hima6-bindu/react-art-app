import { useState, useEffect } from "react";
import ArtworkTable from "./components/ArtworkTable";
import SelectionOverlay from "./components/SelectionOverlay";

export default function App() {
    const [artworks, setArtworks] = useState<any[]>([]);
    const [page, setPage] = useState<number>(1);
    const [totalRecords, setTotalRecords] = useState<number>(0);

    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
    const [showOverlay, setShowOverlay] = useState<boolean>(false);

    // ✅ Fetch artworks for current page
    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await fetch(`https://api.artic.edu/api/v1/artworks?page=${page}`);
                const json = await res.json();

                setArtworks(json.data);
                setTotalRecords(json.pagination.total);
            } catch (err) {
                console.error("Error loading data:", err);
            }
        };

        loadData();
    }, [page]);

    // ✅ Add single row to selected set
    const handleRowSelect = (id: number) => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            next.add(id);
            return next;
        });
    };

    // ✅ Remove single row from selected set
    const handleRowUnselect = (id: number) => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            next.delete(id);
            return next;
        });
    };

    // ✅ Custom selection overlay logic (select N rows on current page)
    const handleCustomSelection = (count: number) => {
        if (count > artworks.length) {
            alert("You cannot select more rows than available on this page.");
            return;
        }

        const updated = new Set(selectedIds);
        const firstN = artworks.slice(0, count);

        firstN.forEach(row => updated.add(row.id));

        setSelectedIds(updated);
        setShowOverlay(false);
    };


    return (
        <div style={{ padding: "20px" }}>
            <h1>Artworks</h1>

            <button onClick={() => setShowOverlay(true)}>
                Custom Select
            </button>

            <ArtworkTable
                data={artworks}
                selectedIds={selectedIds}
                onRowSelect={handleRowSelect}
                onRowUnselect={handleRowUnselect}
                onPageChange={(newPage) => setPage(newPage)}
                totalRecords={totalRecords}
                currentPage={page}
            />

            {showOverlay && (
                <SelectionOverlay
                    onSelectCount={handleCustomSelection}
                    onClose={() => setShowOverlay(false)}
                />
            )}
        </div>
    );
}
