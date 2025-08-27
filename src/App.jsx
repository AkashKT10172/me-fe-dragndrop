// CRIO_SOLUTION_START_MODULE_ONE
import { useState } from "react";
import "./App.css";

function reorder(list, startIndex, endIndex) {
  const next = list.slice();
  const [moved] = next.splice(startIndex, 1);
  next.splice(endIndex, 0, moved);
  return next;
}

export default function App() {
  const [items, setItems] = useState(
    Array.from({ length: 10 }, (_, i) => ({ id: i, label: String(i) }))
  );
  const [dragging, setDragging] = useState(null); // index being dragged
  const [over, setOver] = useState(null);         // index being hovered as drop target

  const onDragStart = (e, index) => {
    setDragging(index);
    e.dataTransfer.effectAllowed = "move";
    // Some browsers need non-empty data to start DnD
    e.dataTransfer.setData("text/plain", String(index));
  };

  const onDragOver = (e, index) => {
    e.preventDefault(); // allow drop
    if (over !== index) setOver(index);
    e.dataTransfer.dropEffect = "move";
  };

  const onDragLeave = (_e, index) => {
    if (over === index) setOver(null);
  };

  const onDrop = (e, index) => {
    e.preventDefault();
    if (dragging === null || dragging === index) return;
    setItems((list) => reorder(list, dragging, index));
    setDragging(null);
    setOver(null);
  };

  const onDragEnd = () => {
    setDragging(null);
    setOver(null);
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Drag & Drop Digits</h1>
        <p className="sub">Drag the boxes to reorder the digits 0–9.</p>

        <div className="grid" role="list" aria-label="Digits">
          {items.map((item, index) => {
            const isDragging = dragging === index;
            const isOver = over === index && dragging !== null && dragging !== index;

            return (
              <div
                key={item.id}
                role="listitem"
                className={`box ${isDragging ? "dragging" : ""} ${isOver ? "over" : ""}`}
                draggable
                onDragStart={(e) => onDragStart(e, index)}
                onDragOver={(e) => onDragOver(e, index)}
                onDragLeave={(e) => onDragLeave(e, index)}
                onDrop={(e) => onDrop(e, index)}
                onDragEnd={onDragEnd}
                aria-grabbed={isDragging}
              >
                {item.label}
              </div>
            );
          })}
        </div>

        <div className="hint">
          Tip: Try reordering to make <code>0123456789</code> or reverse it!
        </div>
      </div>
    </div>
  );
}
// CRIO_SOLUTION_END_MODULE_ONE