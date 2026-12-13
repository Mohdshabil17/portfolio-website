import { useEffect, useState } from "react";

/**
 * Optional soft orange glow that follows the mouse on desktop.
 * Automatically disabled on touch devices. Safe to remove without affecting layout.
 */
export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -300, y: -300 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Disable on touch / coarse-pointer devices
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    setEnabled(true);
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="cursor-glow"
      aria-hidden="true"
      style={{
        transform: `translate3d(${position.x - 160}px, ${position.y - 160}px, 0)`,
      }}
    />
  );
}
