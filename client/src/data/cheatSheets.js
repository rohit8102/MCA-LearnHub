/**
 * Phase 9 – High-Yield Formula & Syntax Reference Sheets
 * Grounded in AKU Patna MCA Semester II (2026–27) syllabus.
 */
export const CHEAT_SHEETS = [
  {
    code: 'MC201',
    title: 'Modern Operating System – Key Formulas',
    items: [
      { label: 'Turnaround Time (TAT)', expr: 'TAT = Completion Time (CT) − Arrival Time (AT)' },
      { label: 'Waiting Time (WT)', expr: 'WT = Turnaround Time (TAT) − Burst Time (BT)' },
      { label: 'Response Time (RT)', expr: 'RT = First CPU Start Time − Arrival Time (AT)' },
      { label: 'Effective Memory Access Time (EMAT)', expr: 'EMAT = (1 − p) × ma + p × page_fault_time' },
      { label: 'Exponential Burst Prediction', expr: 'τ(n+1) = α·t(n) + (1 − α)·τ(n),  α ∈ [0, 1]' },
      { label: 'Logical Address (Paging)', expr: 'Logical Addr = (Page Number p, Offset d); Physical = f × page_size + d' },
    ],
  },
  {
    code: 'MC202',
    title: 'Python Programming – Quick Syntax Sheet',
    items: [
      { label: 'List Comprehension', expr: '[x * x for x in range(1, 6) if x % 2 == 0]' },
      { label: 'Dict Comprehension', expr: '{k: v for k, v in pairs if v >= 50}' },
      { label: 'Generator Expression', expr: '(x * 2 for x in range(n))  # lazy O(1) RAM' },
      { label: 'Lambda Function', expr: 'square = lambda x: x * x' },
      { label: 'Operator Overloading', expr: 'def __add__(self, other): return ...' },
      { label: 'Regex Full Validation', expr: 're.fullmatch(r"^[\\w.-]+@[\\w-]+(?:\\.[\\w-]+)*\\.[a-zA-Z]{2,}$", email)' },
      { label: 'Thread Lock Safety', expr: 'with lock: shared_counter += 1' },
    ],
  },
  {
    code: 'MC203',
    title: 'Internet of Things – Protocols & Hardware Sheet',
    items: [
      { label: 'Servo PWM Duty Cycle (50 Hz)', expr: 'duty(%) = 2.5 + (angle_deg / 180) × 10' },
      { label: 'MQTT Model', expr: 'Publish-Subscribe over TCP (Broker ports 1883 / TLS 8883)' },
      { label: 'CoAP Model', expr: 'Lightweight REST Request/Response over UDP (port 5683)' },
      { label: 'Device Management', expr: 'NETCONF (XML/SSH config) + YANG (data modeling) + SNMP (monitoring)' },
      { label: 'JSON Serialization', expr: 'payload = json.dumps(sensor_dict)  |  data = json.loads(payload)' },
    ],
  },
  {
    code: 'MC204C',
    title: 'Machine Learning – Core Equations',
    items: [
      { label: 'Linear Hypothesis', expr: 'ŷ = m·x + b' },
      { label: 'Mean Squared Error (MSE)', expr: 'MSE = (1/n) · Σ (yᵢ − ŷᵢ)²' },
      { label: 'Gradient Descent Update', expr: 'm := m − α·(∂J/∂m),   b := b − α·(∂J/∂b)' },
      { label: 'Accuracy', expr: '(TP + TN) / (TP + FP + TN + FN)' },
      { label: 'Precision & Recall', expr: 'Precision = TP / (TP + FP)   |   Recall = TP / (TP + FN)' },
      { label: 'F1-Score', expr: 'F1 = 2 × (Precision × Recall) / (Precision + Recall)' },
    ],
  },
  {
    code: 'MC206',
    title: 'Soft Skills – Key Frameworks',
    items: [
      { label: '7Cs of Communication', expr: 'Clear · Concise · Concrete · Correct · Coherent · Complete · Courteous' },
      { label: 'STAR Interview Method', expr: 'Situation -> Task -> Action -> Result' },
      { label: 'Eisenhower Matrix', expr: 'Do (Urgent+Imp) · Schedule (Imp) · Delegate (Urgent) · Eliminate' },
      { label: 'Thomas-Kilmann Conflict', expr: 'Competing · Collaborating · Compromising · Avoiding · Accommodating' },
    ],
  },
];
