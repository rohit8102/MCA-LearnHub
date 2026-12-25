/**
 * Phase 5 – Curated 11-Point Code Examples Library
 * Every entry satisfies Section 5 of the project specification:
 * 1. Problem statement  2. Concept explanation  3. Algorithm/logic
 * 4. Complete source code  5. Line-by-line explanation  6. How to execute
 * 7. Sample input  8. Expected output (REAL verified outputs)
 * 9. Output explanation  10. Common mistakes  11. Practice exercise
 */

export const CODE_EXAMPLES = [
  {
    id: 'py-add-two',
    courseCode: 'MC202',
    unitLabel: 'Unit 1 · Fundamentals',
    language: 'python',
    difficulty: 'Beginner',
    title: 'Addition of Two Numbers',
    titleHi: 'दो संख्याओं का योग',
    problem: 'Read two integers from the user and print their sum.',
    problemHi: 'उपयोगकर्ता से दो पूर्णांक पढ़ें और उनका योग प्रिंट करें।',
    concept: 'Python input() reads text (str). Wrapping it with int() converts the string into an integer so "+" performs addition rather than string concatenation.',
    conceptHi: 'Python का input() टेक्स्ट (str) पढ़ता है। int() से इसे पूर्णांक में बदलकर "+" करने पर संख्यात्मक जोड़ मिलता है।',
    algorithm: [
      'Start the program.',
      'Read first number a and convert to int.',
      'Read second number b and convert to int.',
      'Compute result = a + b.',
      'Display "Sum =" followed by result.',
    ],
    code: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

result = a + b

print("Sum =", result)`,
    lineByLine: [
      'Line 1: Reads first text line from stdin and converts it to integer a.',
      'Line 2: Reads second text line from stdin and converts it to integer b.',
      'Line 4: Adds both integers and saves the value into result.',
      'Line 6: Prints the label and computed sum separated by a space.',
    ],
    runLocal: 'python3 add_numbers.py',
    sampleInput: '10\n20\n',
    expectedOutput: 'Enter first number: Enter second number: Sum = 30',
    outputExplanation: 'When stdin supplies 10 and 20, input() consumes each line without echoing user typing (unlike an interactive terminal), then prints Sum = 30.',
    commonMistakes: [
      'Omitting int() produces "1020" instead of 30 because strings concatenate.',
      'Passing decimal input like "10.5" to int() raises ValueError — use float() instead.',
    ],
    practiceExercise: 'Modify this program to also display difference, product, and safe division (checking b != 0).',
  },
  {
    id: 'py-prime-fibonacci',
    courseCode: 'MC202',
    unitLabel: 'Unit 2 · Control Flow',
    language: 'python',
    difficulty: 'Beginner',
    title: 'Prime Check & Fibonacci Series',
    titleHi: 'प्राइम जाँच और फ़ाइबोनैकी श्रृंखला',
    problem: 'Given n from stdin, print the first n Fibonacci numbers and test whether n is prime.',
    problemHi: 'stdin से n पढ़कर प्रथम n फ़ाइबोनैकी संख्याएँ प्रिंट करें और जाँचें कि n प्राइम है या नहीं।',
    concept: 'Loops (for) iterate efficiently over ranges. Checking divisors only up to √n makes prime testing much faster than checking up to n-1.',
    conceptHi: 'for लूप से रेंज पर आसानी से काम होता है। √n तक विभाजक जाँचने से प्राइम टेस्ट बहुत तेज़ हो जाता है।',
    algorithm: [
      'Read integer n.',
      'Initialize a = 0, b = 1; repeat n times collecting a and advancing (a, b) = (b, a + b).',
      'If n < 2, mark not prime; otherwise test divisors d from 2 to int(n ** 0.5).',
      'Print Fibonacci list and prime test verdict.',
    ],
    code: `n = int(input())

# Generate first n Fibonacci terms
a, b = 0, 1
fib = []
for _ in range(n):
    fib.append(a)
    a, b = b, a + b

# Check if n is prime
is_prime = n >= 2 and all(n % d != 0 for d in range(2, int(n ** 0.5) + 1))

print(f"Fibonacci ({n} terms):", fib)
print(f"Is {n} prime?:", is_prime)`,
    lineByLine: [
      'Line 1: Reads n from standard input.',
      'Lines 4–8: Uses tuple unpacking a, b = b, a + b to generate Fibonacci cleanly.',
      'Line 11: Uses all() with a generator up to √n to check primality.',
      'Lines 13–14: Displays formatted results using f-strings.',
    ],
    runLocal: 'python3 prime_fib.py',
    sampleInput: '7\n',
    expectedOutput: 'Fibonacci (7 terms): [0, 1, 1, 2, 3, 5, 8]\nIs 7 prime?: True',
    outputExplanation: '7 terms starting from 0 give [0, 1, 1, 2, 3, 5, 8]. Since no integer in [2..2] divides 7, is_prime evaluates to True.',
    commonMistakes: [
      'Treating 1 as a prime number — prime numbers are strictly integers >= 2.',
      'Forgetting + 1 inside range(2, int(n ** 0.5) + 1), which misses perfect squares like 9 or 25.',
    ],
    practiceExercise: 'Print all prime numbers between 1 and n using a list comprehension.',
  },
  {
    id: 'py-comprehensions',
    courseCode: 'MC202',
    unitLabel: 'Unit 2 · Comprehensions',
    language: 'python',
    difficulty: 'Intermediate',
    title: 'List, Dict, Set Comprehensions & Generators',
    titleHi: 'कॉम्प्रिहेन्शन और जनरेटर एक्सप्रेशन',
    problem: 'Transform a range of numbers using list, dictionary, and set comprehensions plus a lazy generator expression.',
    problemHi: 'list, dictionary, set कॉम्प्रिहेन्शन और जनरेटर एक्सप्रेशन से संख्याओं को रूपांतरित करें।',
    concept: 'Comprehensions express map+filter pipelines in one readable line. Generators yield items on demand, saving RAM on large datasets.',
    conceptHi: 'कॉम्प्रिहेन्शन एक पंक्ति में फ़िल्टर और मैपिंग करते हैं, जबकि जनरेटर एक-एक मान देकर RAM बचाते हैं।',
    algorithm: [
      'Build squares list for 1..5.',
      'Build dictionary mapping even numbers in 1..6 to their squares.',
      'Build set of unique remainders modulo 3 for 0..9.',
      'Sum doubled values 1..5 via generator expression.',
    ],
    code: `squares = [x * x for x in range(1, 6)]
even_map = {x: x * x for x in range(1, 7) if x % 2 == 0}
unique_mods = {x % 3 for x in range(10)}
gen_sum = sum(x * 2 for x in range(1, 6))

print("Squares:", squares)
print("Even map:", even_map)
print("Unique mods:", sorted(unique_mods))
print("Generator doubled sum:", gen_sum)`,
    lineByLine: [
      'Line 1: List comprehension computes squares eagerly.',
      'Line 2: Dict comprehension adds an if filter for even numbers.',
      'Line 3: Set comprehension discards duplicate remainders automatically.',
      'Line 4: Generator feeds sum() without storing an intermediate list.',
    ],
    runLocal: 'python3 comprehensions.py',
    sampleInput: '',
    expectedOutput: 'Squares: [1, 4, 9, 16, 25]\nEven map: {2: 4, 4: 16, 6: 36}\nUnique mods: [0, 1, 2]\nGenerator doubled sum: 30',
    outputExplanation: 'All three collection types print cleanly, and sum() consumes the generator to yield 2+4+6+8+10 = 30.',
    commonMistakes: [
      'Assuming (x for x in range(5)) creates a tuple — it creates a lazy generator.',
      'Trying to iterate a generator twice without converting it to a list.',
    ],
    practiceExercise: 'Given a list of student marks, use a dict comprehension to keep only students scoring >= 60.',
  },
  {
    id: 'py-oop-exceptions',
    courseCode: 'MC202',
    unitLabel: 'Unit 3 & 4 · OOP & Exceptions',
    language: 'python',
    difficulty: 'Intermediate',
    title: 'BankAccount Class with Custom Exception',
    titleHi: 'कस्टम एक्सेप्शन के साथ BankAccount क्लास',
    problem: 'Model a bank account using OOP and raise a custom InsufficientFundsError when withdrawing more than the balance.',
    problemHi: 'OOP द्वारा बैंक खाता बनाएँ और अधिक निकासी पर कस्टम एक्सेप्शन InsufficientFundsError फेंकें।',
    concept: 'Encapsulating balance inside a class keeps invariants safe. Custom exceptions inheriting from Exception communicate domain errors clearly.',
    conceptHi: 'बैलेंस को क्लास के भीतर सुरक्षित रखना encapsulation है। कस्टम एक्सेप्शन स्पष्ट त्रुटि संदेश देते हैं।',
    algorithm: [
      'Define custom exception InsufficientFundsError(Exception).',
      'Create BankAccount with owner, balance, deposit(), and withdraw().',
      'Raise InsufficientFundsError if amount > balance.',
      'Wrap test transactions in try/except and print final balance.',
    ],
    code: `class InsufficientFundsError(Exception):
    pass

class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        print(f"Deposited {amount}. Balance = {self.balance}")

    def withdraw(self, amount):
        if amount > self.balance:
            raise InsufficientFundsError(f"Cannot withdraw {amount}; only {self.balance} available.")
        self.balance -= amount
        print(f"Withdrew {amount}. Balance = {self.balance}")

acc = BankAccount("Aarav", 1000)
acc.deposit(500)
try:
    acc.withdraw(2000)
except InsufficientFundsError as err:
    print("Blocked:", err)
print("Final balance:", acc.balance)`,
    lineByLine: [
      'Lines 1–2: Declares a domain-specific custom exception.',
      'Lines 4–7: Initializes instance attributes owner and balance.',
      'Lines 13–17: Protects account balance before decrementing.',
      'Lines 21–24: Catches the custom error gracefully without crashing.',
    ],
    runLocal: 'python3 bank_oop.py',
    sampleInput: '',
    expectedOutput: 'Deposited 500. Balance = 1500\nBlocked: Cannot withdraw 2000; only 1500 available.\nFinal balance: 1500',
    outputExplanation: 'Deposit raises the balance to 1500. Withdrawing 2000 raises our custom exception, keeping the balance untouched at 1500.',
    commonMistakes: [
      'Forgetting self as the first parameter of instance methods.',
      'Using bare except: which hides unexpected programming bugs.',
    ],
    practiceExercise: 'Add a ValueError check preventing negative deposits or withdrawals.',
  },
  {
    id: 'py-regex-validate',
    courseCode: 'MC202',
    unitLabel: 'Unit 5 · Regular Expressions',
    language: 'python',
    difficulty: 'Intermediate',
    title: 'Email & Strong Password Validator (Regex)',
    titleHi: 'Regex द्वारा ईमेल और पासवर्ड सत्यापन',
    problem: 'Validate an email address and password strength (8+ chars, uppercase, digit, symbol) using Python re.',
    problemHi: 'Python के re मॉड्यूल से ईमेल और मज़बूत पासवर्ड की जाँच करें।',
    concept: 'Regular expressions describe text patterns compactly. Lookaheads (?=...) let one regex verify multiple independent password rules simultaneously.',
    conceptHi: 'Regex टेक्स्ट पैटर्न पहचानते हैं। Lookahead (?=...) एक साथ कई पासवर्ड नियम जाँचने देता है।',
    algorithm: [
      'Import re module.',
      'Define compiled email pattern and lookahead password pattern.',
      'Test sample emails and passwords with re.fullmatch().',
      'Print VALID or INVALID for each sample.',
    ],
    code: `import re

EMAIL_RE = re.compile(r"^[\\w.-]+@[\\w-]+(?:\\.[\\w-]+)*\\.[a-zA-Z]{2,}$")
PASS_RE = re.compile(r"^(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$")

emails = ["student@aku.ac.in", "bad-email@"]
passwords = ["Mca@2026", "weakpass"]

for e in emails:
    print(e, "->", "VALID" if EMAIL_RE.fullmatch(e) else "INVALID")

for p in passwords:
    print(p, "->", "STRONG" if PASS_RE.fullmatch(p) else "WEAK")`,
    lineByLine: [
      'Line 3: Matches local part, "@", domain name, and 2+ letter TLD.',
      'Line 4: Lookaheads enforce at least one uppercase letter, digit, special char, and length >= 8.',
      'Lines 9–13: fullmatch() verifies the entire string conforms.',
    ],
    runLocal: 'python3 regex_validator.py',
    sampleInput: '',
    expectedOutput: 'student@aku.ac.in -> VALID\nbad-email@ -> INVALID\nMca@2026 -> STRONG\nweakpass -> WEAK',
    outputExplanation: 'Each test string is checked cleanly against its compiled regex pattern.',
    commonMistakes: [
      'Using re.match() instead of re.fullmatch() — match() ignores trailing invalid characters.',
      'Forgetting raw string prefix r"..." causing escape warnings.',
    ],
    practiceExercise: 'Write a regex to extract all 10-digit Indian mobile numbers starting with 6–9 from a log string.',
  },
  {
    id: 'os-scheduling-sim',
    courseCode: 'MC201',
    unitLabel: 'Unit 2 · CPU Scheduling',
    language: 'python',
    difficulty: 'Intermediate',
    title: 'FCFS vs SJF CPU Scheduling Simulator',
    titleHi: 'FCFS बनाम SJF CPU शेड्यूलिंग सिम्युलेटर',
    problem: 'Compare Average Waiting Time (WT) and Average Turnaround Time (TAT) of FCFS and non-preemptive SJF for AT = 0.',
    problemHi: 'AT = 0 के लिए FCFS और नॉन-प्रीएम्टिव SJF के औसत WT और TAT की तुलना करें।',
    concept: 'SJF orders jobs by shortest CPU burst time first, eliminating the Convoy Effect present in FCFS and minimizing average wait time.',
    conceptHi: 'SJF सबसे छोटे CPU बस्ट टाइम को पहले चलाकर Convoy Effect हटाता है और औसत प्रतीक्षा समय घटाता है।',
    algorithm: [
      'Define list of (PID, burst_time) pairs.',
      'Accumulate completion time CT across the chosen execution order.',
      'For AT = 0, TAT = CT and WT = TAT - BT.',
      'Print average WT and TAT for both FCFS and SJF.',
    ],
    code: `procs = [("P1", 6), ("P2", 2), ("P3", 8), ("P4", 3)]

def schedule(order, name):
    time = 0
    total_wt = total_tat = 0
    for pid, bt in order:
        time += bt
        tat = time
        wt = tat - bt
        total_wt += wt
        total_tat += tat
    n = len(order)
    print(f"{name}: Avg WT = {total_wt/n:.2f} ms, Avg TAT = {total_tat/n:.2f} ms")

schedule(procs, "FCFS")
schedule(sorted(procs, key=lambda x: x[1]), "SJF ")`,
    lineByLine: [
      'Line 1: Process tuples (PID, Burst Time).',
      'Lines 6–11: Walks the Gantt chart tracking CT, TAT, and WT.',
      'Line 16: Sorts processes by ascending burst time for SJF.',
    ],
    runLocal: 'python3 scheduling.py',
    sampleInput: '',
    expectedOutput: 'FCFS: Avg WT = 7.50 ms, Avg TAT = 12.25 ms\nSJF : Avg WT = 4.50 ms, Avg TAT = 9.25 ms',
    outputExplanation: 'SJF cuts average waiting time from 7.50 ms down to 4.50 ms (a 40% reduction).',
    commonMistakes: [
      'Forgetting to subtract arrival time when AT differs between processes.',
    ],
    practiceExercise: 'Extend the simulator to compute Round Robin scheduling with Time Quantum = 2 ms.',
  },
  {
    id: 'iot-json-packet',
    courseCode: 'MC203',
    unitLabel: 'Unit 3 · Python for IoT',
    language: 'python',
    difficulty: 'Beginner',
    title: 'IoT Sensor Telemetry JSON Encoder/Decoder',
    titleHi: 'IoT सेंसर टेलीमेट्री JSON पैकेट',
    problem: 'Serialize a simulated DHT11 sensor reading into JSON for MQTT/HTTP transmission and decode it back.',
    problemHi: 'DHT11 सेंसर डेटा को JSON में बदलकर MQTT/HTTP के लिए तैयार करें और वापस डिकोड करें।',
    concept: 'JSON is lightweight, human-readable, and language-independent, making it the standard payload format connecting Raspberry Pi sensors to cloud APIs.',
    conceptHi: 'JSON हल्का और पढ़ने में आसान है, इसलिए Raspberry Pi व क्लाउड के बीच यह सबसे लोकप्रिय डेटा प्रारूप है।',
    algorithm: [
      'Build Python dictionary containing device_id, temperature_c, and humidity_pct.',
      'Encode to JSON text with json.dumps().',
      'Decode JSON text back to dict using json.loads().',
      'Raise alert if temperature exceeds 35°C.',
    ],
    code: `import json

reading = {
    "device_id": "rpi-lab-01",
    "temperature_c": 36.2,
    "humidity_pct": 58,
}

payload = json.dumps(reading)
print("Serialized JSON:", payload)

decoded = json.loads(payload)
status = "ALERT: High Temp" if decoded["temperature_c"] > 35 else "NORMAL"
print("Status:", status)`,
    lineByLine: [
      'Line 9: Converts Python dictionary into a network-ready JSON string.',
      'Line 12: Parses received JSON payload back into a dictionary.',
      'Line 13: Applies a simple edge threshold rule.',
    ],
    runLocal: 'python3 iot_json.py',
    sampleInput: '',
    expectedOutput: 'Serialized JSON: {"device_id": "rpi-lab-01", "temperature_c": 36.2, "humidity_pct": 58}\nStatus: ALERT: High Temp',
    outputExplanation: 'The decoded reading 36.2°C exceeds the 35°C threshold, triggering the high-temperature alert.',
    commonMistakes: [
      'Confusing json.dumps() (string) with json.dump() (file object).',
    ],
    practiceExercise: 'Add a timestamp field using datetime.now().isoformat() and parse a list of 3 sensor readings.',
  },
  {
    id: 'js-es6-pipelines',
    courseCode: 'MC204B',
    unitLabel: 'Unit 1 · ES6+ JavaScript',
    language: 'javascript',
    difficulty: 'Beginner',
    title: 'ES6+ Destructuring, Spread & Array Pipelines',
    titleHi: 'ES6+ डिस्ट्रक्चरिंग, स्प्रेड और एरे मेथड',
    problem: 'Filter passing MCA students, add a bonus grade immutably using spread syntax, and compute their average marks in Node.js.',
    problemHi: 'Node.js में उत्तीर्ण छात्रों को फ़िल्टर करें, spread सिंटैक्स से बोनस जोड़ें और औसत निकालें।',
    concept: 'React heavily relies on immutable array methods (.filter, .map, .reduce) and spread syntax (...) so Virtual DOM diffing detects state updates cleanly.',
    conceptHi: 'React में .filter, .map, .reduce और spread (...) बहुत महत्वपूर्ण हैं क्योंकि ये डेटा को सुरक्षित (immutable) ढंग से बदलते हैं।',
    algorithm: [
      'Start with an array of student objects.',
      'Filter students with marks >= 50.',
      'Map each into a new object using spread {...s, marks: s.marks + 5}.',
      'Reduce to compute average score.',
    ],
    code: `const students = [
  { name: "Ananya", marks: 82 },
  { name: "Rohan", marks: 44 },
  { name: "Meera", marks: 71 },
];

const passedWithBonus = students
  .filter(({ marks }) => marks >= 50)
  .map((student) => ({ ...student, marks: student.marks + 5 }));

const avg =
  passedWithBonus.reduce((sum, s) => sum + s.marks, 0) /
  passedWithBonus.length;

console.log("Passed (+5 bonus):", passedWithBonus);
console.log("Average:", avg.toFixed(2));`,
    lineByLine: [
      'Line 8: Uses parameter destructuring ({ marks }) inside .filter().',
      'Line 9: Spread syntax creates a shallow copy instead of mutating original objects.',
      'Line 12: .reduce() totals updated marks to calculate average.',
    ],
    runLocal: 'node es6_pipeline.js',
    sampleInput: '',
    expectedOutput: "Passed (+5 bonus): [ { name: 'Ananya', marks: 87 }, { name: 'Meera', marks: 76 } ]\nAverage: 81.50",
    outputExplanation: 'Rohan (44) is excluded; Ananya and Meera get +5 bonus immutably, averaging (87 + 76) / 2 = 81.50.',
    commonMistakes: [
      'Mutating student.marks directly inside .map() breaks immutability in React state.',
    ],
    practiceExercise: 'Sort passedWithBonus in descending order of marks without mutating the original array.',
  },
];

export function getCodeExampleById(id) {
  return CODE_EXAMPLES.find((ex) => ex.id === id) || CODE_EXAMPLES[0];
}
