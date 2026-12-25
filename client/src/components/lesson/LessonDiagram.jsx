/**
 * Clean, responsive, theme-aware inline SVG diagrams for flagship Phase 4 lessons.
 * Colors automatically inherit our CSS custom properties (Light & Dark themes).
 */
export default function LessonDiagram({ type }) {
  if (!type) return null;

  if (type === 'os-layers') {
    return (
      <figure className="lesson-diagram-card">
        <svg viewBox="0 0 640 272" className="lesson-svg" role="img" aria-label="Layered architecture of a computer system">
          <rect x="60" y="14" width="520" height="44" rx="8" fill="var(--tone-blue-soft)" stroke="var(--tone-blue)" strokeWidth="1.5" />
          <text x="320" y="41" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700">Users (Students, Developers, Admins)</text>

          <line x1="320" y1="58" x2="320" y2="76" stroke="var(--border-strong)" strokeWidth="2" />

          <rect x="60" y="76" width="520" height="44" rx="8" fill="var(--tone-teal-soft)" stroke="var(--tone-teal)" strokeWidth="1.5" />
          <text x="320" y="103" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700">Application Programs (Browser, Python, VS Code, Games)</text>

          <line x1="320" y1="120" x2="320" y2="152" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="336" y="126" width="186" height="20" rx="10" fill="var(--bg-surface-subtle)" />
          <text x="429" y="140" textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontWeight="600">System Calls (Mode 1 -&gt; 0)</text>

          <rect x="60" y="152" width="520" height="48" rx="8" fill="var(--brand-primary)" />
          <text x="320" y="181" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700">Operating System Kernel (Process, Memory, File &amp; I/O Mgr)</text>

          <line x1="320" y1="200" x2="320" y2="216" stroke="var(--border-strong)" strokeWidth="2" />

          <rect x="60" y="216" width="520" height="44" rx="8" fill="var(--bg-surface-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="320" y="243" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700">Computer Hardware (CPU, RAM, SSD/Disk, Keyboard, Network)</text>
        </svg>
        <figcaption>Figure: Layered view of Hardware, Operating System Kernel, Applications, and Users.</figcaption>
      </figure>
    );
  }

  if (type === 'cpu-gantt') {
    return (
      <figure className="lesson-diagram-card">
        <svg viewBox="0 0 640 215" className="lesson-svg" role="img" aria-label="FCFS vs SJF Gantt chart comparison">
          {/* FCFS */}
          <text x="20" y="28" fill="var(--text-primary)" fontSize="13" fontWeight="700">FCFS Order [P1=6, P2=2, P3=8, P4=3] — Avg WT = 7.50 ms</text>
          <rect x="20" y="40" width="189" height="40" rx="4" fill="var(--tone-blue-soft)" stroke="var(--tone-blue)" strokeWidth="1.5" />
          <text x="114" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">P1 (6)</text>
          <rect x="209" y="40" width="63" height="40" rx="4" fill="var(--tone-teal-soft)" stroke="var(--tone-teal)" strokeWidth="1.5" />
          <text x="240" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">P2</text>
          <rect x="272" y="40" width="252" height="40" rx="4" fill="var(--tone-amber-soft)" stroke="var(--tone-amber)" strokeWidth="1.5" />
          <text x="398" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">P3 (8)</text>
          <rect x="524" y="40" width="95" height="40" rx="4" fill="var(--tone-indigo-soft)" stroke="var(--tone-indigo)" strokeWidth="1.5" />
          <text x="571" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">P4 (3)</text>
          <text x="20" y="96" fill="var(--text-muted)" fontSize="11">0</text>
          <text x="205" y="96" fill="var(--text-muted)" fontSize="11">6</text>
          <text x="268" y="96" fill="var(--text-muted)" fontSize="11">8</text>
          <text x="518" y="96" fill="var(--text-muted)" fontSize="11">16</text>
          <text x="610" y="96" fill="var(--text-muted)" fontSize="11">19</text>

          {/* SJF */}
          <text x="20" y="132" fill="var(--text-primary)" fontSize="13" fontWeight="700">SJF Order [P2=2, P4=3, P1=6, P3=8] — Avg WT = 4.50 ms (40% lower wait)</text>
          <rect x="20" y="144" width="63" height="40" rx="4" fill="var(--tone-teal-soft)" stroke="var(--tone-teal)" strokeWidth="1.5" />
          <text x="51" y="169" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">P2</text>
          <rect x="83" y="144" width="95" height="40" rx="4" fill="var(--tone-indigo-soft)" stroke="var(--tone-indigo)" strokeWidth="1.5" />
          <text x="130" y="169" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">P4 (3)</text>
          <rect x="178" y="144" width="189" height="40" rx="4" fill="var(--tone-blue-soft)" stroke="var(--tone-blue)" strokeWidth="1.5" />
          <text x="272" y="169" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">P1 (6)</text>
          <rect x="367" y="144" width="252" height="40" rx="4" fill="var(--tone-amber-soft)" stroke="var(--tone-amber)" strokeWidth="1.5" />
          <text x="493" y="169" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">P3 (8)</text>
          <text x="20" y="200" fill="var(--text-muted)" fontSize="11">0</text>
          <text x="79" y="200" fill="var(--text-muted)" fontSize="11">2</text>
          <text x="174" y="200" fill="var(--text-muted)" fontSize="11">5</text>
          <text x="362" y="200" fill="var(--text-muted)" fontSize="11">11</text>
          <text x="610" y="200" fill="var(--text-muted)" fontSize="11">19</text>
        </svg>
        <figcaption>Figure: Gantt Chart comparing FCFS vs Non-preemptive SJF for AT = 0.</figcaption>
      </figure>
    );
  }

  if (type === 'iot-architecture') {
    return (
      <figure className="lesson-diagram-card">
        <svg viewBox="0 0 640 165" className="lesson-svg" role="img" aria-label="4-layer IoT architecture diagram">
          <rect x="16" y="34" width="136" height="92" rx="10" fill="var(--tone-teal-soft)" stroke="var(--tone-teal)" strokeWidth="1.5" />
          <text x="84" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">1. Perception</text>
          <text x="84" y="84" textAnchor="middle" fill="var(--text-secondary)" fontSize="11">Sensors &amp; Actuators</text>
          <text x="84" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="10">DHT11, PIR, Servo</text>

          <path d="M154 80 H174" stroke="var(--brand-primary)" strokeWidth="2.5" markerEnd="url(#arrow)" />

          <rect x="174" y="34" width="136" height="92" rx="10" fill="var(--tone-blue-soft)" stroke="var(--tone-blue)" strokeWidth="1.5" />
          <text x="242" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">2. Network</text>
          <text x="242" y="84" textAnchor="middle" fill="var(--text-secondary)" fontSize="11">Connectivity</text>
          <text x="242" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Wi-Fi, BLE, MQTT</text>

          <path d="M312 80 H332" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="332" y="34" width="136" height="92" rx="10" fill="var(--tone-indigo-soft)" stroke="var(--tone-indigo)" strokeWidth="1.5" />
          <text x="400" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">3. Processing</text>
          <text x="400" y="84" textAnchor="middle" fill="var(--text-secondary)" fontSize="11">Edge &amp; Cloud</text>
          <text x="400" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="10">RPi, AWS, Firebase</text>

          <path d="M470 80 H490" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="490" y="34" width="134" height="92" rx="10" fill="var(--tone-amber-soft)" stroke="var(--tone-amber)" strokeWidth="1.5" />
          <text x="557" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">4. Application</text>
          <text x="557" y="84" textAnchor="middle" fill="var(--text-secondary)" fontSize="11">User Interfaces</text>
          <text x="557" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Web App, Alerts</text>
        </svg>
        <figcaption>Figure: Standard 4-Layer IoT Data Flow from physical sensors to user dashboard.</figcaption>
      </figure>
    );
  }

  if (type === 'virtual-dom') {
    return (
      <figure className="lesson-diagram-card">
        <svg viewBox="0 0 640 165" className="lesson-svg" role="img" aria-label="React Virtual DOM reconciliation flow">
          <rect x="18" y="38" width="132" height="86" rx="10" fill="var(--bg-surface-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="84" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">State Update</text>
          <text x="84" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="11">setCount(c + 1)</text>

          <line x1="150" y1="81" x2="178" y2="81" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="178" y="38" width="136" height="86" rx="10" fill="var(--tone-blue-soft)" stroke="var(--tone-blue)" strokeWidth="1.5" />
          <text x="246" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">New V-DOM</text>
          <text x="246" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="11">In-memory JS tree</text>

          <line x1="314" y1="81" x2="342" y2="81" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="342" y="38" width="136" height="86" rx="10" fill="var(--tone-teal-soft)" stroke="var(--tone-teal)" strokeWidth="1.5" />
          <text x="410" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Diffing</text>
          <text x="410" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Old vs New tree</text>

          <line x1="478" y1="81" x2="506" y2="81" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="506" y="38" width="118" height="86" rx="10" fill="var(--brand-primary)" />
          <text x="565" y="72" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Real DOM</text>
          <text x="565" y="92" textAnchor="middle" fill="#dbeafe" fontSize="11">Minimal patch</text>
        </svg>
        <figcaption>Figure: React Virtual DOM Reconciliation pipeline.</figcaption>
      </figure>
    );
  }

  if (type === 'linear-regression') {
    return (
      <figure className="lesson-diagram-card">
        <svg viewBox="0 0 640 210" className="lesson-svg" role="img" aria-label="Linear regression best-fit line">
          <line x1="90" y1="175" x2="540" y2="175" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="90" y1="22" x2="90" y2="175" stroke="var(--border-strong)" strokeWidth="2" />
          {/* Best-fit line y = 2x + 1 mapped smoothly */}
          <line x1="120" y1="158" x2="500" y2="34" stroke="var(--brand-primary)" strokeWidth="3" />
          {/* Data points */}
          <circle cx="170" cy="142" r="7" fill="var(--accent-teal)" />
          <circle cx="260" cy="112" r="7" fill="var(--accent-teal)" />
          <circle cx="350" cy="83" r="7" fill="var(--accent-teal)" />
          <circle cx="440" cy="54" r="7" fill="var(--accent-teal)" />
          {/* Predicted point x=5 */}
          <circle cx="490" cy="37" r="7" fill="none" stroke="var(--tone-amber)" strokeWidth="3" />
          <text x="170" y="162" textAnchor="middle" fill="var(--text-muted)" fontSize="11">(1,3)</text>
          <text x="260" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="11">(2,5)</text>
          <text x="350" y="103" textAnchor="middle" fill="var(--text-muted)" fontSize="11">(3,7)</text>
          <text x="440" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="11">(4,9)</text>
          <text x="530" y="34" fill="var(--tone-amber)" fontSize="11" fontWeight="700">Pred (5, 11)</text>
          <text x="210" y="54" fill="var(--brand-primary)" fontSize="13" fontWeight="700">ŷ = 2.0002x + 0.9993</text>
          <text x="320" y="198" textAnchor="middle" fill="var(--text-secondary)" fontSize="12">Input Feature (x)</text>
          <text x="34" y="100" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" transform="rotate(-90 34 100)">Target (y)</text>
        </svg>
        <figcaption>Figure: Trained best-fit line learned via Gradient Descent (MSE ≈ 0.000000).</figcaption>
      </figure>
    );
  }

  if (type === 'comm-7cs') {
    return (
      <figure className="lesson-diagram-card">
        <svg viewBox="0 0 640 165" className="lesson-svg" role="img" aria-label="Sender Message Channel Receiver Feedback loop">
          <rect x="20" y="30" width="110" height="58" rx="8" fill="var(--tone-blue-soft)" stroke="var(--tone-blue)" strokeWidth="1.5" />
          <text x="75" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Sender</text>

          <line x1="130" y1="59" x2="178" y2="59" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="178" y="30" width="124" height="58" rx="8" fill="var(--tone-teal-soft)" stroke="var(--tone-teal)" strokeWidth="1.5" />
          <text x="240" y="55" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Message</text>
          <text x="240" y="73" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Clear · Concise · 7Cs</text>

          <line x1="302" y1="59" x2="348" y2="59" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="348" y="30" width="116" height="58" rx="8" fill="var(--tone-indigo-soft)" stroke="var(--tone-indigo)" strokeWidth="1.5" />
          <text x="406" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Channel</text>

          <line x1="464" y1="59" x2="508" y2="59" stroke="var(--brand-primary)" strokeWidth="2.5" />

          <rect x="508" y="30" width="112" height="58" rx="8" fill="var(--tone-amber-soft)" stroke="var(--tone-amber)" strokeWidth="1.5" />
          <text x="564" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">Receiver</text>

          {/* Feedback return arc */}
          <path d="M564 90 V132 H75 V90" fill="none" stroke="var(--accent-teal)" strokeWidth="2" strokeDasharray="6 4" />
          <rect x="248" y="118" width="144" height="26" rx="13" fill="var(--accent-teal-soft)" />
          <text x="320" y="135" textAnchor="middle" fill="var(--accent-teal)" fontSize="11" fontWeight="700">Feedback (Closes Loop)</text>
        </svg>
        <figcaption>Figure: Communication Cycle showing Message encoding, Channel, Receiver, and Feedback.</figcaption>
      </figure>
    );
  }

  return null;
}
