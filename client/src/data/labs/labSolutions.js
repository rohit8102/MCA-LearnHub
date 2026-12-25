/**
 * Phase 6 – Verified Lab Solutions & Guided Workbook Builder
 * Maps "<LAB_CODE>:<ASSIGNMENT_NUMBER>" -> complete verified code, execution
 * instructions, sample input, expected output, procedure steps, and viva prep.
 *
 * For remaining official assignments among the 90 total, getLabGuide() builds
 * a clean, honest structured lab workbook referencing the official statement.
 */

export const LAB_SOLUTIONS = {
  /* ---------------- MC207: Python Programming Lab ---------------- */
  'MC207:1': {
    language: 'python',
    tools: 'Python 3.10+',
    runCommand: 'python3 mc207_01_basics.py',
    code: `c = 37.0
print("Fahrenheit:", (c * 9/5) + 32)
r = 5
print("Circle Area:", round(3.14159 * r * r, 2))
x, y = 10, 25
x, y = y, x
print("After swap:", x, y)`,
    sampleInput: '',
    expectedOutput: 'Fahrenheit: 98.6\nCircle Area: 78.54\nAfter swap: 25 10',
    explanation: 'Applies Celsius-to-Fahrenheit formula, area of a circle (πr²), and Python tuple unpacking swap (x, y = y, x) without a temporary variable.',
    vivaTip: 'Explain why Python can swap x, y = y, x in one line (right side packs into a tuple before unpacking).',
  },
  'MC207:2': {
    language: 'python',
    tools: 'Python 3.10+',
    runCommand: 'python3 mc207_02_conditionals.py',
    code: `marks = 82
grade = "A+" if marks >= 90 else "A" if marks >= 80 else "B" if marks >= 70 else "C" if marks >= 60 else "F"
year = 2024
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print("Grade:", grade, "| Leap 2024:", is_leap)`,
    sampleInput: '',
    expectedOutput: 'Grade: A | Leap 2024: True',
    explanation: 'Uses conditional expressions for grading and the Gregorian leap-year rule (divisible by 4 except centuries unless divisible by 400).',
    vivaTip: 'Why is 1900 NOT a leap year while 2000 IS a leap year?',
  },
  'MC207:3': {
    language: 'python',
    tools: 'Python 3.10+',
    runCommand: 'python3 mc207_03_loops.py',
    code: `import math

print("Factorial(5):", math.factorial(5))
n = 6
a, b, fib = 0, 1, []
for _ in range(n):
    fib.append(a)
    a, b = b, a + b
print("Fib(6):", fib)`,
    sampleInput: '',
    expectedOutput: 'Factorial(5): 120\nFib(6): [0, 1, 1, 2, 3, 5]',
    explanation: 'Demonstrates iterative Fibonacci generation and built-in math.factorial().',
    vivaTip: 'Compare time complexity of iterative vs naive recursive Fibonacci.',
  },
  'MC207:5': {
    language: 'python',
    tools: 'Python 3.10+',
    runCommand: 'python3 mc207_05_functions.py',
    code: `def power(base, exp=2):
    return base ** exp

print("Default power(5):", power(5), "| power(2,4):", power(2, 4))
sq = lambda v: v * v
print("Lambda sq(7):", sq(7))`,
    sampleInput: '',
    expectedOutput: 'Default power(5): 25 | power(2,4): 16\nLambda sq(7): 49',
    explanation: 'Shows default arguments (exp=2) and an anonymous lambda expression.',
    vivaTip: 'What is the difference between *args and **kwargs in Python functions?',
  },
  'MC207:8': {
    language: 'python',
    tools: 'Python 3.10+',
    runCommand: 'python3 mc207_08_oop.py',
    code: `class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

print("v1 + v2 =", Vector(2, 3) + Vector(4, 5))`,
    sampleInput: '',
    expectedOutput: 'v1 + v2 = Vector(6, 8)',
    explanation: 'Overloads the "+" operator via the dunder method __add__ so two Vector objects add naturally.',
    vivaTip: 'Name three magic/dunder methods used for operator overloading.',
  },
  'MC207:12': {
    language: 'python',
    tools: 'Python 3.10+ (threading module)',
    runCommand: 'python3 mc207_12_locks.py',
    code: `import threading

counter = 0
lock = threading.Lock()

def increment():
    global counter
    for _ in range(10000):
        with lock:
            counter += 1

threads = [threading.Thread(target=increment) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print("Thread-safe counter:", counter)`,
    sampleInput: '',
    expectedOutput: 'Thread-safe counter: 40000',
    explanation: 'A Lock protects the critical section (counter += 1) preventing race conditions across 4 concurrent threads.',
    vivaTip: 'What happens to counter without lock.acquire()/with lock? Explain race condition.',
  },
  'MC207:13': {
    language: 'python',
    tools: 'Python 3.10+ (queue & threading)',
    runCommand: 'python3 mc207_13_producer_consumer.py',
    code: `import queue, threading

q = queue.Queue(maxsize=2)
items = []

def producer():
    for val in [10, 20, 30]:
        q.put(val)
    q.put(None)  # sentinel

def consumer():
    while True:
        val = q.get()
        if val is None:
            break
        items.append(val)

t1, t2 = threading.Thread(target=producer), threading.Thread(target=consumer)
t1.start(); t2.start(); t1.join(); t2.join()
print("Consumed:", items)`,
    sampleInput: '',
    expectedOutput: 'Consumed: [10, 20, 30]',
    explanation: 'queue.Queue is thread-safe and handles bounded buffer locking internally between producer and consumer.',
    vivaTip: 'Why is a bounded buffer needed in Producer-Consumer synchronization?',
  },

  /* ---------------- MC208: Internet of Things Lab ---------------- */
  'MC208:2': {
    language: 'python',
    tools: 'Raspberry Pi + DHT11/22 + Adafruit_DHT (or use Simulator above)',
    runCommand: 'python3 dht11_read.py',
    code: `# Hardware-independent demo packet (use the interactive simulator above without a Pi)
import json

sensor = {"sensor": "DHT11", "pin_bcm": 4, "temp_c": 29.4, "humidity_pct": 62}
print("LCD Line 1:", f"Temp: {sensor['temp_c']} C")
print("LCD Line 2:", f"Hum : {sensor['humidity_pct']} %")
print("Cloud JSON:", json.dumps(sensor))`,
    sampleInput: '',
    expectedOutput: 'LCD Line 1: Temp: 29.4 C\nLCD Line 2: Hum : 62 %\nCloud JSON: {"sensor": "DHT11", "pin_bcm": 4, "temp_c": 29.4, "humidity_pct": 62}',
    explanation: 'Formats DHT11 temperature & humidity for a 16×2 LCD display and serializes a JSON packet for cloud upload.',
    vivaTip: 'Why do IoT projects typically use DHT22 over DHT11 for higher accuracy?',
  },
  'MC208:12': {
    language: 'python',
    tools: 'paho-mqtt + Mosquitto broker (or HiveMQ)',
    runCommand: 'pip install paho-mqtt && python3 mqtt_pub.py',
    code: `# Reference MQTT topic publisher format (requires local/cloud broker to connect)
import json

topic = "aku/mca/room1/env"
message = json.dumps({"temp_c": 28.5, "status": "OK"})
print(f"PUBLISH -> Topic: {topic}")
print(f"PAYLOAD -> {message}")`,
    sampleInput: '',
    expectedOutput: 'PUBLISH -> Topic: aku/mca/room1/env\nPAYLOAD -> {"temp_c": 28.5, "status": "OK"}',
    explanation: 'Demonstrates MQTT topic hierarchy and compact JSON payload published through a broker (port 1883 / TLS 8883).',
    vivaTip: 'Explain MQTT QoS levels 0, 1, and 2.',
  },
  'MC208:14': {
    language: 'python',
    tools: 'Flask (pip install flask)',
    runCommand: 'python3 app.py  # opens http://localhost:5000/api/sensor',
    code: `# Flask REST API template for IoT sensor ingestion
from flask import Flask, jsonify, request
app = Flask(__name__)
readings = []

@app.route("/api/sensor", methods=["POST"])
def add_reading():
    data = request.get_json()
    readings.append(data)
    return jsonify({"saved": True, "count": len(readings)}), 201

@app.route("/api/sensor", methods=["GET"])
def get_readings():
    return jsonify(readings)`,
    sampleInput: '',
    expectedOutput: 'Reference Flask server script (install flask and run locally to expose port 5000).',
    explanation: 'Provides POST endpoint to ingest JSON telemetry from ESP8266/Raspberry Pi and GET endpoint for web dashboards.',
    vivaTip: 'Contrast HTTP REST (stateless request/response) vs MQTT (broker publish/subscribe).',
  },

  /* ---------------- MC209A: Cloud Mgmt & Security Lab ---------------- */
  'MC209A:3': {
    language: 'text',
    tools: 'AWS Free Tier Console or AWS CLI v2',
    runCommand: 'aws iam create-user --user-name mca-student',
    code: `# Minimal IAM Least-Privilege Policy (Read-Only S3 Bucket)
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::mca-lab-bucket",
        "arn:aws:s3:::mca-lab-bucket/*"
      ]
    }
  ]
}`,
    sampleInput: '',
    expectedOutput: 'Attaches read-only access strictly to mca-lab-bucket; blocks delete/write & other buckets.',
    explanation: 'Demonstrates the Principle of Least Privilege — grant only the exact actions and ARNs required.',
    vivaTip: 'Why should root account access keys never be used for daily development?',
  },
  'MC209A:13': {
    language: 'javascript',
    tools: 'AWS Lambda (Node.js 22 runtime) + API Gateway + DynamoDB',
    runCommand: 'node lambda_test.js',
    code: `// Simulated AWS Lambda handler for local Node.js verification
async function handler(event) {
  const body = JSON.parse(event.body || "{}");
  return {
    statusCode: 200,
    body: JSON.stringify({ saved: true, item: body.name || "sample" }),
  };
}

handler({ body: JSON.stringify({ name: "MCA Cloud Note" }) }).then((res) =>
  console.log("Lambda Response:", res)
);`,
    sampleInput: '',
    expectedOutput: 'Lambda Response: { statusCode: 200, body: \'{"saved":true,"item":"MCA Cloud Note"}\' }',
    explanation: 'Tests the AWS Lambda event/response contract locally before uploading to API Gateway.',
    vivaTip: 'What is a Lambda cold start and how do you reduce it?',
  },

  /* ---------------- MC209B: ReactJS Lab ---------------- */
  'MC209B:2': {
    language: 'javascript',
    tools: 'Node.js 20+ / Browser DevTools',
    runCommand: 'node mc209b_02_es6.js',
    code: `const user = { name: "Ananya", sem: 2, role: "MCA" };
const { name, sem } = user;
const updated = { ...user, score: 95 };

const fetchNote = () => Promise.resolve(\`\${name} (Sem \${sem}) scored \${updated.score}\`);

(async () => {
  const msg = await fetchNote();
  console.log(msg);
})();`,
    sampleInput: '',
    expectedOutput: 'Ananya (Sem 2) scored 95',
    explanation: 'Combines ES6 object destructuring, spread copy, arrow functions, template literals, and async/await.',
    vivaTip: 'How does Async/Await improve readability over nested .then() Promise chains?',
  },
  'MC209B:6': {
    language: 'text',
    tools: 'React 19 + Vite',
    runCommand: 'npm run dev',
    code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  // Functional update guarantees safe batching
  const addTwo = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return <button onClick={addTwo}>Count: {count}</button>;
}`,
    sampleInput: '',
    expectedOutput: 'Clicking the button increments count accurately by 2 on every click.',
    explanation: 'Using updater callback (c) => c + 1 avoids stale closure state during React batched updates.',
    vivaTip: 'Why does calling setCount(count + 1) twice inside one handler only add 1?',
  },

  /* ---------------- MC209C: Machine Learning Lab ---------------- */
  'MC209C:3': {
    language: 'python',
    tools: 'Python 3.10+ (pure Python — no external libs needed)',
    runCommand: 'python3 mc209c_03_gd.py',
    code: `X = [1, 2, 3, 4]
y = [3, 5, 7, 9]
m, b, lr, epochs = 0.0, 0.0, 0.1, 200
n = len(X)

for _ in range(epochs):
    preds = [m * x + b for x in X]
    dm = (-2 / n) * sum(x * (yi - pi) for x, yi, pi in zip(X, y, preds))
    db = (-2 / n) * sum(yi - pi for yi, pi in zip(y, preds))
    m -= lr * dm
    b -= lr * db

print(f"m={m:.4f}, b={b:.4f}, pred(5)={m * 5 + b:.4f}")`,
    sampleInput: '',
    expectedOutput: 'm=2.0002, b=0.9993, pred(5)=11.0005',
    explanation: 'Trains y = mx + b from scratch with Gradient Descent and converges on the true line y = 2x + 1.',
    vivaTip: 'What happens if the learning rate α is too small vs too large?',
  },
  'MC209C:5': {
    language: 'python',
    tools: 'Python 3.10+ (pure Python confusion matrix metrics)',
    runCommand: 'python3 mc209c_05_metrics.py',
    code: `# Compute Accuracy, Precision, Recall, and F1 from confusion matrix counts
tp, fp, tn, fn = 45, 5, 42, 8
accuracy = (tp + tn) / (tp + fp + tn + fn)
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)
print(f"Accuracy={accuracy:.2f}, Precision={precision:.2f}, Recall={recall:.2f}, F1={f1:.2f}")`,
    sampleInput: '',
    expectedOutput: 'Accuracy=0.87, Precision=0.90, Recall=0.85, F1=0.87',
    explanation: 'Evaluates binary classification quality beyond plain accuracy — crucial for imbalanced datasets.',
    vivaTip: 'When is Recall more important than Precision (e.g., cancer screening or fraud alerts)?',
  },

  /* ---------------- MC209D: Cyber Security Lab ---------------- */
  'MC209D:1': {
    language: 'text',
    tools: 'Nmap on an authorized local test lab (VM/Metasploitable only)',
    runCommand: 'nmap -sV -O 192.168.56.101',
    code: `# Ethical lab commands (run ONLY on machines you own or have explicit permission to test)
# 1. Discover active hosts in host-only lab subnet
nmap -sn 192.168.56.0/24

# 2. Scan top TCP ports + service versions + OS fingerprint
nmap -sV -O 192.168.56.101

# 3. Save structured report for lab record
nmap -sV -oN scan_report.txt 192.168.56.101`,
    sampleInput: '',
    expectedOutput: 'Lists open TCP ports, running service banners/versions, and estimated OS inside scan_report.txt.',
    explanation: 'Service version detection (-sV) helps administrators patch outdated daemons before attackers exploit them.',
    vivaTip: 'Why is permission/scope authorization mandatory before running Nmap against any IP?',
  },
  'MC209D:2': {
    language: 'text',
    tools: 'Linux iptables (or ufw / Windows Defender Firewall)',
    runCommand: 'sudo iptables -L -n -v',
    code: `# Safe inbound firewall rule sequence for a Linux lab server
sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A INPUT -i lo -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 23 -j DROP   # block insecure Telnet
sudo iptables -L -n -v`,
    sampleInput: '',
    expectedOutput: 'Allows existing sessions, loopback, SSH (22), HTTPS (443) and drops Telnet (23).',
    explanation: 'Stateful inspection (ESTABLISHED,RELATED) ensures return packets for legitimate connections stay open.',
    vivaTip: 'Difference between DROP and REJECT targets in iptables?',
  },
};

export function hasLabSolution(labCode, assignmentNumber) {
  return Boolean(LAB_SOLUTIONS[`${String(labCode).toUpperCase()}:${assignmentNumber}`]);
}

export function getLabGuide(labCode, assignment) {
  const key = `${String(labCode).toUpperCase()}:${assignment.number}`;
  const solved = LAB_SOLUTIONS[key];

  if (solved) {
    return {
      isSolved: true,
      ...solved,
      steps: [
        'Read the official AKU assignment statement carefully.',
        `Prepare required environment: ${solved.tools}.`,
        'Review the code / commands below and click "Try in Playground" (when available) to run live.',
        'Record actual output, screenshots, and the viva takeaway in your practical file.',
      ],
    };
  }

  return {
    isSolved: false,
    language: 'text',
    tools: labCode === 'MC207' ? 'Python 3.10+' : labCode === 'MC208' ? 'Raspberry Pi / Packet Tracer / Node-RED' : 'See official course software stack',
    runCommand: 'Follow the guided procedure below in your lab environment',
    code: null,
    sampleInput: '',
    expectedOutput: '',
    explanation: 'Guided workbook generated strictly from the official AKU syllabus assignment statement. Full runnable source code for this exercise can be added next or practiced in Code Playground.',
    vivaTip: 'Be ready to explain the objective, algorithm/steps, edge cases, and real-world use case during viva.',
    steps: [
      `Aim: ${assignment.statement}`,
      'Identify inputs, required libraries/hardware, and expected output format.',
      'Implement cleanly with comments and meaningful variable names.',
      'Test with at least two valid inputs and one edge/error case.',
      'Document source code, execution steps, and genuine terminal output in your lab record.',
    ],
  };
}
