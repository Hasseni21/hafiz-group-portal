import { useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig, cancelFrame, frame, useReducedMotion } from "motion/react";

export default function MotionProvider({ children }) {
  const lenisRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    function update(data) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }
    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        ref={lenisRef}
        options={{ autoRaf: false, smoothWheel: !reduce, anchors: { offset: -44 } }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}