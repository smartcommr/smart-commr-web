"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

// The "one server" picture from the prototype, drawn in stages as it scrolls into view.
// The whole diagram triggers at once: on phones it scrolls sideways, so parts of it may never enter the viewport.
export function ArchDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, margin: "-100px" });
  const appear = (delay: number) => ({ initial: { opacity: 0, y: 8 }, animate: shown ? { opacity: 1, y: 0 } : undefined, transition: { duration: 0.45, delay } });
  const draw = (delay: number) => ({ initial: { pathLength: 0 }, animate: shown ? { pathLength: 1 } : undefined, transition: { duration: 0.7, delay, ease: "easeInOut" as const } });

  return (
    <div ref={ref} tabIndex={0} role="region" aria-label="Architecture diagram" className="mt-12 overflow-x-auto rounded-2xl border border-line bg-white p-4 shadow-[0_30px_70px_-40px_rgb(33_41_92/0.45)] sm:p-8">
      <svg viewBox="0 0 1040 330" role="img" aria-labelledby="dg-t dg-d" className="block h-auto w-full min-w-[640px] font-sans">
        <title id="dg-t">How SMART CoMM-R fits together</title>
        <desc id="dg-d">Field phones and office browsers connect over HTTPS to one server. The server runs the web app and API, a background worker, a database, file storage and optional AI. Approved figures can be sent to DHIS2.</desc>
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#1C7293" />
          </marker>
        </defs>

        <motion.g {...appear(0)}>
          <rect x="0" y="40" width="200" height="104" rx="12" fill="#EAF3F7" />
          <text x="20" y="74" fontSize="17" fontWeight="700" fill="#21295C">Field phones</text>
          <text x="20" y="98" fontSize="14" fill="#565D70">Android app, works offline</text>
          <text x="20" y="120" fontSize="14" fill="#565D70">Saves on the device</text>
        </motion.g>
        <motion.g {...appear(0.1)}>
          <rect x="0" y="186" width="200" height="104" rx="12" fill="#EAF3F7" />
          <text x="20" y="220" fontSize="17" fontWeight="700" fill="#21295C">Office browsers</text>
          <text x="20" y="244" fontSize="14" fill="#565D70">Review, planning</text>
          <text x="20" y="266" fontSize="14" fill="#565D70">and reports</text>
        </motion.g>

        <motion.path {...draw(0.5)} d="M206 92 H300" stroke="#1C7293" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#ah)" markerStart="url(#ah)" fill="none" className="[animation:dash_1.2s_linear_infinite]" />
        <motion.text {...appear(0.6)} x="214" y="82" fontSize="13" fill="#1C7293">syncs later</motion.text>
        <motion.path {...draw(0.6)} d="M206 238 H300" stroke="#1C7293" strokeWidth="2" markerEnd="url(#ah)" markerStart="url(#ah)" fill="none" />
        <motion.text {...appear(0.7)} x="214" y="228" fontSize="13" fill="#1C7293">HTTPS</motion.text>

        <motion.g {...appear(0.2)}>
          <rect x="306" y="10" width="520" height="310" rx="16" fill="#fff" stroke="#21295C" strokeWidth="2" />
          <text x="330" y="44" fontSize="17" fontWeight="800" fill="#21295C">Your server</text>
          <text x="806" y="44" fontSize="13" fill="#8B91A2" textAnchor="end">Docker, 2 CPUs, 4 GB RAM</text>
        </motion.g>
        <g fontSize="14">
          <motion.g {...appear(0.3)}>
            <rect x="330" y="64" width="472" height="44" rx="8" fill="#21295C" />
            <text x="348" y="91" fill="#fff" fontWeight="600">HTTPS (automatic certificates)</text>
          </motion.g>
          <motion.g {...appear(0.4)}>
            <rect x="330" y="122" width="228" height="76" rx="8" fill="#F6F8FA" stroke="#DFE3EA" />
            <text x="348" y="152" fill="#21295C" fontWeight="700">Web app and API</text>
            <text x="348" y="176" fill="#565D70">Django + React</text>
          </motion.g>
          <motion.g {...appear(0.48)}>
            <rect x="574" y="122" width="228" height="76" rx="8" fill="#F6F8FA" stroke="#DFE3EA" />
            <text x="592" y="152" fill="#21295C" fontWeight="700">Background worker</text>
            <text x="592" y="176" fill="#565D70">Exports, email, reports</text>
          </motion.g>
          <motion.g {...appear(0.56)}>
            <rect x="330" y="212" width="148" height="84" rx="8" fill="#F6F8FA" stroke="#DFE3EA" />
            <text x="348" y="244" fill="#21295C" fontWeight="700">Database</text>
            <text x="348" y="268" fill="#565D70">PostgreSQL</text>
          </motion.g>
          <motion.g {...appear(0.64)}>
            <rect x="492" y="212" width="148" height="84" rx="8" fill="#F6F8FA" stroke="#DFE3EA" />
            <text x="510" y="244" fill="#21295C" fontWeight="700">Photos, files</text>
            <text x="510" y="268" fill="#565D70">MinIO</text>
          </motion.g>
          <motion.g {...appear(0.72)}>
            <rect x="654" y="212" width="148" height="84" rx="8" fill="#FDF6EA" stroke="#F4A742" strokeDasharray="5 4" />
            <text x="672" y="244" fill="#21295C" fontWeight="700">AI (optional)</text>
            <text x="672" y="268" fill="#565D70">Runs locally</text>
          </motion.g>
        </g>

        <motion.path {...draw(0.9)} d="M832 165 H900" stroke="#1C7293" strokeWidth="2" markerEnd="url(#ah)" fill="none" />
        <motion.g {...appear(1)}>
          <rect x="906" y="118" width="134" height="94" rx="12" fill="#EAF3F7" />
          <text x="924" y="152" fontSize="17" fontWeight="700" fill="#21295C">DHIS2</text>
          <text x="924" y="176" fontSize="14" fill="#565D70">Approved</text>
          <text x="924" y="196" fontSize="14" fill="#565D70">figures</text>
        </motion.g>
      </svg>
    </div>
  );
}
