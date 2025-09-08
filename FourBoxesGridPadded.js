// FourBoxesGridPadded.js
function layout() {
  const CONTAINER_PAD = 40;
  const GUTTER = 8;

  return {
    name: "Four Boxes Grid (Padded)",
    getFrameAssignments: (windows, s) => {
      const frames = {};
      if (!windows || windows.length === 0) return frames;

      const x0 = s.x + CONTAINER_PAD;
      const y0 = s.y + CONTAINER_PAD;
      const usableW = s.width - CONTAINER_PAD * 2;
      const usableH = s.height - CONTAINER_PAD * 2;

      // 2 columns, 2 rows -> gutters between columns and between rows
      const colW1 = Math.floor((usableW - GUTTER) / 2);
      const colW2 = usableW - colW1 - GUTTER;
      const rowH1 = Math.floor((usableH - GUTTER) / 2);
      const rowH2 = usableH - rowH1 - GUTTER;

      const cells = [
        { x: x0,                 y: y0,                 w: colW1, h: rowH1 }, // top-left
        { x: x0 + colW1 + GUTTER, y: y0,                 w: colW2, h: rowH1 }, // top-right
        { x: x0,                 y: y0 + rowH1 + GUTTER, w: colW1, h: rowH2 }, // bottom-left
        { x: x0 + colW1 + GUTTER, y: y0 + rowH1 + GUTTER, w: colW2, h: rowH2 }, // bottom-right
      ];

      const n = windows.length;

      // First 3 cells: one window each (if present)
      for (let i = 0; i < Math.min(n, 3); i++) {
        const c = cells[i];
        frames[windows[i].id] = { x: c.x, y: c.y, width: c.w, height: c.h };
      }

      // Bottom-right cell: stack remaining windows (>= 4th)
      if (n >= 4) {
        const c = cells[3];
        const rest = n - 3;
        const gaps = Math.max(0, rest - 1) * GUTTER;
        const baseH = Math.floor((c.h - gaps) / rest);

        let y = c.y;
        for (let j = 3; j < n; j++) {
          const isLast = j === n - 1;
          const h = isLast ? (c.h - (y - c.y)) : baseH;
          frames[windows[j].id] = { x: c.x, y, width: c.w, height: h };
          y += h + GUTTER;
        }
      }

      return frames;
    },
  };
}

