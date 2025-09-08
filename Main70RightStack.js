// Main70RightStackPadded.js
// Main window gets 70% width (left). Others stacked vertically in right 30%.
// Adds container padding (around whole layout) and tiny gaps between panes.

function layout() {
  const RATIO = 0.7;           // main pane width ratio
  const CONTAINER_PAD = 40;    // padding around all edges
  const GUTTER = 8;            // spacing between main & side, and between stacked side windows

  return {
    name: "Main 70 + Right Stack Padded",
    /**
     * @param {Array<{id: string}>} windows
     * @param {{x:number,y:number,width:number,height:number}} s
     */
    getFrameAssignments: (windows, s) => {
      const frames = {};
      if (!windows || windows.length === 0) return frames;

      // Shrink usable container by padding
      const x0 = s.x + CONTAINER_PAD;
      const y0 = s.y + CONTAINER_PAD;
      const usableW = s.width - CONTAINER_PAD * 2;
      const usableH = s.height - CONTAINER_PAD * 2;

      // Widths
      const mainW = Math.round(usableW * RATIO);
      const sideW = usableW - mainW - GUTTER; // minus gutter between panes

      // Main window
      frames[windows[0].id] = {
        x: x0,
        y: y0,
        width: mainW,
        height: usableH,
      };

      // If only one window, we're done
      if (windows.length === 1) return frames;

      // Stack remaining windows vertically on the right side
      const nSide = windows.length - 1;
      const totalGaps = GUTTER * (nSide - 1);
      const baseH = Math.floor((usableH - totalGaps) / nSide);

      let y = y0;
      for (let i = 1; i < windows.length; i++) {
        const isLast = i === windows.length - 1;
        const h = isLast ? (usableH - (y - y0)) : baseH;

        frames[windows[i].id] = {
          x: x0 + mainW + GUTTER, // after main + gutter
          y,
          width: sideW,
          height: h,
        };

        y += h + GUTTER;
      }

      return frames;
    },
  };
}

