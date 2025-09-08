// ThreeColumnsPadded.js
function layout() {
  const CONTAINER_PAD = 40;
  const GUTTER = 8;

  return {
    name: "Three Columns (Padded)",
    getFrameAssignments: (windows, s) => {
      const frames = {};
      if (!windows || windows.length === 0) return frames;

      const x0 = s.x + CONTAINER_PAD;
      const y0 = s.y + CONTAINER_PAD;
      const usableW = s.width - CONTAINER_PAD * 2;
      const usableH = s.height - CONTAINER_PAD * 2;

      // 3 columns -> two vertical gutters between them
      const colW1 = Math.floor((usableW - 2 * GUTTER) / 3);
      const colW2 = colW1;
      const colW3 = usableW - colW1 - colW2 - 2 * GUTTER;

      // Distribute windows as evenly as possible across 3 cols
      const n = windows.length;
      const counts = [];
      let remaining = n;
      let colsLeft = 3;
      for (let k = 0; k < 3; k++) {
        const take = Math.ceil(remaining / colsLeft);
        counts.push(take);
        remaining -= take;
        colsLeft -= 1;
      }

      const colX = [x0, x0 + colW1 + GUTTER, x0 + colW1 + GUTTER + colW2 + GUTTER];
      const colW = [colW1, colW2, colW3];

      let idx = 0;
      for (let c = 0; c < 3; c++) {
        const cCount = counts[c];
        const gaps = Math.max(0, cCount - 1) * GUTTER;
        const baseH = cCount ? Math.floor((usableH - gaps) / Math.max(1, cCount)) : 0;
        let y = y0;

        for (let j = 0; j < cCount && idx < n; j++, idx++) {
          const isLast = j === cCount - 1;
          const h = isLast ? (usableH - (y - y0)) : baseH;
          frames[windows[idx].id] = { x: colX[c], y, width: colW[c], height: h };
          y += h + GUTTER;
        }
      }

      return frames;
    },
  };
}

