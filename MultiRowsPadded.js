// MultiRowsPadded.js
function layout() {
  const ROWS = 3;           // <— change this to 2, 3, 4, etc.
  const CONTAINER_PAD = 40; // outer padding
  const GUTTER = 8;         // spacing between rows and between windows in a row

  return {
    name: `Multi Rows ${ROWS} (Padded)`,
    getFrameAssignments: (windows, s) => {
      const frames = {};
      if (!windows || windows.length === 0) return frames;

      const x0 = s.x + CONTAINER_PAD;
      const y0 = s.y + CONTAINER_PAD;
      const usableW = s.width - CONTAINER_PAD * 2;
      const usableH = s.height - CONTAINER_PAD * 2;

      // Row heights: ROWS rows → (ROWS - 1) vertical gutters
      const totalRowGaps = GUTTER * Math.max(0, ROWS - 1);
      const baseRowH = Math.floor((usableH - totalRowGaps) / ROWS);

      // Determine per-row window counts (distribute remainders to top rows)
      const n = windows.length;
      const basePerRow = Math.floor(n / ROWS);
      let remainder = n % ROWS;

      // Precompute y for each row
      const rowY = [];
      let y = y0;
      for (let r = 0; r < ROWS; r++) {
        rowY.push(y);
        const rowH = (r === ROWS - 1) ? (usableH - (y - y0)) : baseRowH;
        y += rowH + GUTTER;
      }

      // Place windows row by row
      let idx = 0;
      for (let r = 0; r < ROWS; r++) {
        // This row gets basePerRow, plus one if remainder > 0
        const count = basePerRow + (remainder > 0 ? 1 : 0);
        if (remainder > 0) remainder -= 1;

        if (count <= 0) continue;

        // Row height (last row takes remainder height automatically)
        const rowTop = rowY[r];
        const rowH = (r === ROWS - 1) ? (usableH - (rowTop - y0)) : baseRowH;

        // Horizontal layout for this row
        const gaps = Math.max(0, count - 1) * GUTTER;
        const baseW = Math.floor((usableW - gaps) / count);

        let x = x0;
        for (let i = 0; i < count; i++, idx++) {
          const isLast = i === count - 1;
          const w = isLast ? (usableW - (x - x0)) : baseW;
          frames[windows[idx].id] = { x, y: rowTop, width: w, height: rowH };
          x += w + GUTTER;
        }
      }

      return frames;
    },
  };
}

