// WideWithPadding.js
// One window, centered. 100px padding on all sides (width/height reduced by 200).

function layout() {
  const PADDING = 25;

  return {
    name: "Wide with Padding",
    /**
     * @param {Array<{id: string}>} windows
     * @param {{x:number,y:number,width:number,height:number}} screenFrame
     * @returns {Object<string, {x:number,y:number,width:number,height:number}>}
     */
    getFrameAssignments: (windows, screenFrame) => {
      if (!windows || windows.length === 0) return {};

      const x = screenFrame.x + PADDING;
      const y = screenFrame.y + PADDING;
      const width  = Math.max(0, screenFrame.width  - PADDING * 2);
      const height = Math.max(0, screenFrame.height - PADDING * 2);

      const frame = { x, y, width, height };

      // Give the same centered frame to all windows (behaves like single-window focus).
      const frames = {};
      for (const w of windows) frames[w.id] = frame;
      return frames;
    },
  };
}

