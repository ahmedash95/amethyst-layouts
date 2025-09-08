// TwoColumnsPadded.js
function layout() {
  const CONTAINER_PAD = 40; // outer padding
  const GUTTER = 8;         // gaps between columns and stacked windows

  return {
    name: "Two Columns (Padded)",
    getFrameAssignments: (windows, s) => {
      const frames = {};
      if (!windows || windows.length === 0) return frames;

      const x0 = s.x + CONTAINER_PAD;
      const y0 = s.y + CONTAINER_PAD;
      const usableW = s.width - CONTAINER_PAD * 2;
      const usableH = s.height - CONTAINER_PAD * 2;

      // 2 columns with one vertical gutter between them
      const colW1 = Math.floor((usableW - GUTTER) / 2);
      const colW2 = usableW - colW1 - GUTTER;

      // Split windows across columns (balanced)
      const n = windows.length;
      const leftCount = Math.ceil(n / 2);
      const rightCount = n - leftCount;

      // Stack left column
      const leftGaps = Math.max(0, leftCount - 1) * GUTTER;
      const leftBaseH = leftCount ? Math.floor((usableH - leftGaps) / Math.max(1, leftCount)) : 0;

      let y = y0;
      for (let i = 0; i < leftCount; i++) {
        const isLast = i === leftCount - 1;
        const h = isLast ? (usableH - (y - y0)) : leftBaseH;
        frames[windows[i].id] = { x: x0, y, width: colW1, height: h };
        y += h + GUTTER;
      }

      // Stack right column
      y = y0;
      const start = leftCount;
      const rightGaps = Math.max(0, rightCount - 1) * GUTTER;
      const rightBaseH = rightCount ? Math.floor((usableH - rightGaps) / Math.max(1, rightCount)) : 0;

      for (let j = 0; j < rightCount; j++) {
        const idx = start + j;
        const isLast = j === rightCount - 1;
        const h = isLast ? (usableH - (y - y0)) : rightBaseH;
        frames[windows[idx].id] = {
          x: x0 + colW1 + GUTTER,
          y,
          width: colW2,
          height: h,
        };
        y += h + GUTTER;
      }

      return frames;
    },
  };
}

