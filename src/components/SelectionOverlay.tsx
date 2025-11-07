import { useState } from "react";

type SelectionOverlayProps = {
    onSelectCount: (count: number) => void;
    onClose: () => void;
};

export default function SelectionOverlay({ onSelectCount, onClose }: SelectionOverlayProps) {
    const [count, setCount] = useState<number>(0);

    return (
        <div
            style={{
                position: "absolute",
                top: "140px",
                left: "40px",
                background: "#fff",
                padding: "20px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.1)"
            }}
        >
            <h3>Select N Rows</h3>

            <input
                type="number"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                placeholder="Enter number"
                style={{ padding: "8px", width: "150px", marginBottom: "10px" }}
            />

            <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => onSelectCount(count)}>Select</button>
                <button onClick={onClose}>Cancel</button>
            </div>
        </div>
    );
}
