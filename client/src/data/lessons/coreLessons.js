/**
 * Flagship Authored 5-Level Bilingual Lessons (Phase 4)
 * Keys use format: "<COURSE_CODE>:<UNIT_NUMBER>:<TOPIC_INDEX_1_BASED>"
 *
 * Every lesson follows the required Beginner -> Intermediate -> Advanced ->
 * Practical Implementation -> Assessment pedagogy in English & Hindi.
 */

export const CORE_LESSONS = {
  /* ======================================================================
     MC201 – Unit 1, Topic 1: OS and the Computer System
     ====================================================================== */
  'MC201:1:1': {
    isAuthored: true,
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    diagram: 'os-layers',
    prerequisites: [
      'Basic familiarity with hardware parts (CPU, RAM, keyboard, hard disk).',
      'Knowing what an application program is (like a browser or VS Code).',
    ],
    prerequisitesHi: [
      'कंप्यूटर हार्डवेयर भागों (CPU, RAM, कीबोर्ड, हार्ड डिस्क) की बुनियादी समझ।',
      'एप्लिकेशन प्रोग्राम (जैसे ब्राउज़र या VS Code) क्या होता है, इसकी जानकारी।',
    ],
    objectives: [
      'Define an Operating System (OS) and explain why a computer cannot be used easily without one.',
      'Identify the 4 core components of a computer system: Hardware, OS, Applications, and Users.',
      'Distinguish between Kernel Mode (privileged) and User Mode.',
    ],
    objectivesHi: [
      'ऑपरेटिंग सिस्टम (OS) को परिभाषित करें और समझाएँ कि इसके बिना कंप्यूटर का उपयोग कठिन क्यों है।',
      'कंप्यूटर सिस्टम के 4 मुख्य घटकों (Hardware, OS, Applications, Users) की पहचान करें।',
      'Kernel Mode (विशेषाधिकार प्राप्त) और User Mode के बीच अंतर स्पष्ट करें।',
    ],
    levels: {
      beginner: {
        summary:
          'An Operating System (OS) is the master software that sits between computer hardware and you. Just like a hotel manager coordinates rooms, electricity, and housekeeping so guests only ask at the front desk, the OS manages the CPU, RAM, and disk so your apps do not fight over hardware.',
        summaryHi:
          'ऑपरेटिंग सिस्टम (OS) वह मुख्य सॉफ्टवेयर है जो कंप्यूटर हार्डवेयर और उपयोगकर्ता के बीच एक पुल का काम करता है। जैसे होटल मैनेजर कमरों, बिजली और सफाई को संभालता है ताकि मेहमानों को केवल रिसेप्शन पर कहना पड़े, वैसे ही OS CPU, RAM और डिस्क को प्रबंधित करता है।',
        points: [
          {
            title: 'What is it?',
            titleHi: 'यह क्या है?',
            body: 'System software that manages hardware resources and provides services for application programs.',
            bodyHi: 'सिस्टम सॉफ्टवेयर जो हार्डवेयर संसाधनों को प्रबंधित करता है और एप्लिकेशन को सेवाएँ देता है।',
          },
          {
            title: 'Why do we need it?',
            titleHi: 'हमें इसकी आवश्यकता क्यों है?',
            body: 'Without an OS, every programmer would need to write raw hardware instructions just to print text or read a key press.',
            bodyHi: 'OS के बिना हर प्रोग्रामर को टेक्स्ट प्रिंट करने या की दबाने के लिए सीधे हार्डवेयर कोड लिखना पड़ता।',
          },
          {
            title: 'Real-life examples',
            titleHi: 'दैनिक जीवन के उदाहरण',
            body: 'Windows 11 on laptops, Linux (Ubuntu) on servers, Android/iOS on smartphones, and macOS.',
            bodyHi: 'लैपटॉप पर Windows 11, सर्वर पर Linux (Ubuntu), स्मार्टफोन पर Android/iOS और macOS।',
          },
        ],
        terms: [
          { term: 'Hardware', meaning: 'Physical components — CPU, RAM, SSD, keyboard.', meaningHi: 'भौतिक हिस्से — CPU, RAM, SSD, कीबोर्ड।' },
          { term: 'Kernel', meaning: 'Core part of the OS always running in memory with full hardware control.', meaningHi: 'OS का मुख्य हिस्सा जो हमेशा मेमोरी में रहता है और हार्डवेयर को नियंत्रित करता है।' },
          { term: 'System Call', meaning: 'Safe doorway apps use to request OS services (like opening a file).', meaningHi: 'सुरक्षित माध्यम जिससे एप्लिकेशन OS से सेवाएँ (जैसे फ़ाइल खोलना) माँगते हैं।' },
        ],
      },
      intermediate: {
        explanation:
          'A computer system is layered into four parts: Hardware -> Operating System -> Application Programs -> Users. The OS acts simultaneously as a Resource Allocator (deciding which program gets CPU time or RAM) and a Control Program (preventing illegal memory access or system crashes).',
        explanationHi:
          'कंप्यूटर सिस्टम चार स्तरों में बँटा है: Hardware -> Operating System -> Application Programs -> Users। OS दो मुख्य भूमिकाएँ निभाता है — Resource Allocator (किसे कितना CPU या RAM मिले) और Control Program (गलत मेमोरी एक्सेस व क्रैश रोकना)।',
        steps: [
          'Power on -> BIOS/UEFI runs POST (Power-On Self-Test) to check hardware.',
          'Bootloader loads the OS Kernel from disk into main memory (RAM).',
          'Kernel initializes device drivers, interrupts, memory tables, and starts the user shell/GUI.',
          'When you open Chrome, Chrome makes system calls to ask the OS for memory, display buffer, and network sockets.',
        ],
        stepsHi: [
          'कंप्यूटर चालू होने पर BIOS/UEFI हार्डवेयर की जाँच (POST) करता है।',
          'Bootloader डिस्क से OS Kernel को मुख्य मेमोरी (RAM) में लोड करता है।',
          'Kernel डिवाइस ड्राइवर, इंटरप्ट और मेमोरी टेबल तैयार करके यूज़र इंटरफेस शुरू करता है।',
          'जब आप ब्राउज़र खोलते हैं, तो वह सिस्टम कॉल के ज़रिए OS से मेमोरी और नेटवर्क की माँग करता है।',
        ],
      },
      advanced: {
        explanation:
          'Modern CPUs enforce dual-mode execution using a hardware Mode Bit (0 = Kernel Mode, 1 = User Mode). Privileged instructions (disabling interrupts, writing I/O ports, changing page tables) can only run in Kernel Mode. If a user program attempts one directly, the CPU raises a trap and the OS terminates or isolates the process.',
        explanationHi:
          'आधुनिक CPU हार्डवेयर Mode Bit (0 = Kernel Mode, 1 = User Mode) से दोहरे मोड को लागू करते हैं। विशेषाधिकार प्राप्त निर्देश केवल Kernel Mode में चलते हैं। यदि कोई सामान्य प्रोग्राम उन्हें चलाने की कोशिश करे, तो CPU एक trap उत्पन्न करता है।',
        useCases: [
          'Cloud virtual machines & containers (Linux namespaces + cgroups power Docker and Kubernetes).',
          'Real-time flight controllers and medical devices where predictable latency saves lives.',
          'Mobile sandboxing on Android/iOS keeping banking apps isolated from untrusted apps.',
        ],
      },
      practical: {
        problem: 'Inspect your active OS kernel and system details using Python\'s built-in platform module.',
        problemHi: 'Python के इनबिल्ट platform मॉड्यूल से अपने सक्रिय OS और कर्नेल की जानकारी देखें।',
        language: 'python',
        code: `import platform\n\nprint("OS Name :", platform.system())\nprint("Release :", platform.release())\nprint("Arch    :", platform.machine())\nprint("Python  :", platform.python_version())`,
        lineByLine: [
          'import platform -> loads Python\'s standard OS-inspection module.',
          'platform.system() -> returns the OS family (e.g., Linux, Windows, Darwin).',
          'platform.release() -> returns the kernel or OS release version.',
          'platform.machine() -> returns CPU architecture (e.g., x86_64 or arm64).',
        ],
        runCommand: 'python3 os_info.py',
        sampleInput: 'No user input required',
        expectedOutput: `OS Name : Linux\nRelease : 6.x\nArch    : x86_64\nPython  : 3.12.x`,
        outputNote: 'Exact release and Python patch version vary by your computer.',
        commonErrors: [
          'Confusing BIOS/UEFI firmware with the Operating System — firmware only boots the OS.',
          'Thinking GUI (Desktop icons) IS the OS — Linux servers run completely without a GUI.',
        ],
      },
      assessment: {
        mcqs: [
          {
            question: 'Which component stays resident in RAM while the computer is running and directly controls hardware?',
            options: ['Compiler', 'Kernel', 'Text Editor', 'Web Browser'],
            answer: 1,
            explanation: 'The Kernel is the privileged core of the OS that stays loaded in RAM throughout system operation.',
          },
          {
            question: 'When the CPU mode bit is set to 1, the processor executes in:',
            options: ['Kernel Mode', 'BIOS Mode', 'User Mode', 'Safe Disk Mode'],
            answer: 2,
            explanation: 'Mode bit 1 indicates User Mode (restricted instructions); 0 indicates Kernel/Supervisor Mode.',
          },
          {
            question: 'How does an application safely request a file read from the OS?',
            options: ['Directly overwriting RAM', 'Through a System Call', 'By editing BIOS settings', 'Disabling CPU interrupts'],
            answer: 1,
            explanation: 'System calls provide a controlled interface to transition into Kernel Mode for privileged operations.',
          },
        ],
        shortQuestions: [
          'Explain why an OS is called both a Resource Allocator and a Control Program.',
          'Differentiate between Kernel Mode and User Mode with two examples each.',
        ],
        longQuestions: [
          'Describe the layered architecture of a computer system with a neat diagram and trace what happens during booting.',
        ],
      },
    },
  },

  /* ======================================================================
     MC201 – Unit 2, Topic 7: Non-preemptive Scheduling Policies (FCFS & SJF)
     ====================================================================== */
  'MC201:2:7': {
    isAuthored: true,
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    diagram: 'cpu-gantt',
    prerequisites: [
      'Understanding of Process vs Program and basic process states (Ready, Running, Waiting).',
      'Basic arithmetic for averages.',
    ],
    prerequisitesHi: [
      'Process बनाम Program और प्रोसेस अवस्थाओं (Ready, Running, Waiting) की समझ।',
      'औसत (Average) निकालने की सामान्य गणित।',
    ],
    objectives: [
      'Compare FCFS (First-Come, First-Served) and SJF (Shortest Job First) non-preemptive scheduling.',
      'Draw Gantt charts accurately and compute Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT).',
      'Identify the Convoy Effect in FCFS and Starvation risk in SJF.',
    ],
    objectivesHi: [
      'FCFS और SJF नॉन-प्रीएम्टिव शेड्यूलिंग की तुलना करें।',
      'Gantt चार्ट बनाकर CT, TAT और WT की सटीक गणना करें।',
      'FCFS में Convoy Effect और SJF में Starvation की समस्या को पहचानें।',
    ],
    levels: {
      beginner: {
        summary:
          'In non-preemptive CPU scheduling, once a process gets the CPU, it keeps running until it finishes or voluntarily waits for I/O. FCFS works like a fair ticket queue; SJF serves the quickest customer first to shrink overall wait time.',
        summaryHi:
          'नॉन-प्रीएम्टिव CPU शेड्यूलिंग में एक बार किसी प्रोसेस को CPU मिल जाने के बाद वह तब तक नहीं रुकता जब तक पूरा न हो जाए। FCFS एक सामान्य लाइन (क्यू) की तरह है, जबकि SJF सबसे छोटे काम को पहले पूरा करता है।',
        points: [
          {
            title: 'FCFS (First-Come, First-Served)',
            titleHi: 'FCFS (पहले आओ, पहले पाओ)',
            body: 'Simple FIFO queue. Fair in arrival order, but slow if a huge job arrives first (Convoy Effect).',
            bodyHi: 'आसान FIFO कतार। यदि कोई बड़ा काम पहले आ जाए तो बाकी सब को इंतज़ार करना पड़ता है (Convoy Effect)।',
          },
          {
            title: 'SJF (Shortest Job First)',
            titleHi: 'SJF (सबसे छोटा काम पहले)',
            body: 'Selects the ready process with the smallest CPU burst time. Mathematically minimizes average waiting time.',
            bodyHi: 'सबसे कम CPU बस्ट टाइम वाले प्रोसेस को चुनता है। औसत प्रतीक्षा समय सबसे कम रहता है।',
          },
        ],
        terms: [
          { term: 'Burst Time (BT)', meaning: 'Total CPU time a process needs to finish.', meaningHi: 'प्रोसेस को पूरा होने के लिए आवश्यक कुल CPU समय।' },
          { term: 'Turnaround Time (TAT)', meaning: 'CT − Arrival Time (total time spent in system).', meaningHi: 'CT − Arrival Time (सिस्टम में बिताया कुल समय)।' },
          { term: 'Waiting Time (WT)', meaning: 'TAT − Burst Time (time spent waiting in Ready queue).', meaningHi: 'TAT − Burst Time (Ready कतार में इंतज़ार का समय)।' },
        ],
      },
      intermediate: {
        explanation:
          'Solved Numerical (All processes arrive at AT = 0): P1(BT=6), P2(BT=2), P3(BT=8), P4(BT=3). Compare FCFS order [P1, P2, P3, P4] against SJF order [P2, P4, P1, P3]:',
        explanationHi:
          'हल किया गया संख्यात्मक प्रश्न (सभी के लिए AT = 0): P1(6), P2(2), P3(8), P4(3)। FCFS क्रम [P1, P2, P3, P4] और SJF क्रम [P2, P4, P1, P3] की तुलना करें:',
        steps: [
          'FCFS completion times: P1=6, P2=8, P3=16, P4=19.',
          'FCFS Waiting Times: P1=0, P2=6, P3=8, P4=16 -> Avg WT = (0+6+8+16)/4 = 7.5 ms | Avg TAT = 12.25 ms.',
          'SJF order (shortest BT first): P2(2) -> P4(3) -> P1(6) -> P3(8). Completion: P2=2, P4=5, P1=11, P3=19.',
          'SJF Waiting Times: P2=0, P4=2, P1=5, P3=11 -> Avg WT = (0+2+5+11)/4 = 4.5 ms | Avg TAT = 9.25 ms (40% less waiting!).',
        ],
        stepsHi: [
          'FCFS Completion Time: P1=6, P2=8, P3=16, P4=19.',
          'FCFS Waiting Time: P1=0, P2=6, P3=8, P4=16 -> औसत WT = 7.5 ms | औसत TAT = 12.25 ms।',
          'SJF क्रम: P2(2) -> P4(3) -> P1(6) -> P3(8)। Completion: P2=2, P4=5, P1=11, P3=19.',
          'SJF Waiting Time: P2=0, P4=2, P1=5, P3=11 -> औसत WT = 4.5 ms | औसत TAT = 9.25 ms (40% कम प्रतीक्षा!)।',
        ],
      },
      advanced: {
        explanation:
          'In real operating systems, exact future CPU burst time is unknown. OS kernels estimate next burst time using Exponential Averaging: τ(n+1) = α·t(n) + (1 − α)·τ(n), where α ∈ [0,1]. SJF also risks Starvation when short jobs keep arriving indefinitely; Aging gradually boosts priority of waiting long jobs.',
        explanationHi:
          'वास्तविक OS में आने वाला CPU बस्ट टाइम पहले से ज्ञात नहीं होता। कर्नेल Exponential Averaging सूत्र τ(n+1) = α·t(n) + (1 − α)·τ(n) से अनुमान लगाते हैं। लगातार छोटे जॉब आने पर लंबे जॉब Starvation का शिकार हो सकते हैं — जिसे Aging से हल किया जाता है।',
        useCases: [
          'Batch processing clusters executing predictable analytics jobs overnight.',
          'Print spoolers using FIFO (FCFS) queues so documents print fairly in arrival order.',
        ],
      },
      practical: {
        problem: 'Compute FCFS vs SJF Average Waiting Time and Turnaround Time in Python (AT = 0).',
        problemHi: 'Python में FCFS बनाम SJF के औसत WT और TAT की गणना करें (AT = 0)।',
        language: 'python',
        code: `procs = [("P1", 6), ("P2", 2), ("P3", 8), ("P4", 3)]\n\ndef schedule(order, name):\n    time = 0\n    total_wt = total_tat = 0\n    for pid, bt in order:\n        time += bt\n        tat = time\n        wt = tat - bt\n        total_wt += wt\n        total_tat += tat\n    n = len(order)\n    print(f"{name}: Avg WT = {total_wt/n:.2f} ms, Avg TAT = {total_tat/n:.2f} ms")\n\nschedule(procs, "FCFS")\nschedule(sorted(procs, key=lambda x: x[1]), "SJF ")`,
        lineByLine: [
          'procs -> list of (process_id, burst_time) tuples.',
          'time += bt -> accumulates completion time (CT) along the Gantt chart.',
          'sorted(..., key=lambda x: x[1]) -> orders processes by ascending burst time for SJF.',
        ],
        runCommand: 'python3 scheduling.py',
        sampleInput: 'P1=6, P2=2, P3=8, P4=3 (AT=0)',
        expectedOutput: `FCFS: Avg WT = 7.50 ms, Avg TAT = 12.25 ms\nSJF : Avg WT = 4.50 ms, Avg TAT = 9.25 ms`,
        outputNote: 'Verified output matches manual Gantt chart math exactly.',
        commonErrors: [
          'Forgetting to subtract Arrival Time when processes arrive at different times (TAT = CT − AT).',
          'Sorting P1..P4 by arrival order incorrectly when applying SJF with non-zero arrival times.',
        ],
      },
      assessment: {
        mcqs: [
          {
            question: 'Which scheduling anomaly occurs in FCFS when short processes get stuck behind one very long process?',
            options: ['Thrashing', 'Convoy Effect', 'Deadlock', 'Page Fault'],
            answer: 1,
            explanation: 'The Convoy Effect hurts average waiting time severely when a CPU-bound long process blocks shorter jobs.',
          },
          {
            question: 'Which non-preemptive policy gives the minimum average waiting time for a fixed set of jobs arriving together?',
            options: ['FCFS', 'SJF', 'Random', 'LIFO'],
            answer: 1,
            explanation: 'SJF (Shortest Job First) is provably optimal for minimizing average waiting time.',
          },
        ],
        shortQuestions: [
          'Write formulas for Turnaround Time (TAT) and Waiting Time (WT).',
          'What is Starvation in SJF and how does Aging solve it?',
        ],
        longQuestions: [
          'Given P1(0,7), P2(2,4), P3(4,1), P4(5,4), draw Gantt charts and compare FCFS and non-preemptive SJF.',
        ],
      },
    },
  },

  /* ======================================================================
     MC202 – Unit 1, Topic 1: Introduction to Python
     ====================================================================== */
  'MC202:1:1': {
    isAuthored: true,
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    diagram: null,
    prerequisites: ['No prior programming experience required — ideal absolute-beginner starting point!'],
    prerequisitesHi: ['किसी पूर्व प्रोग्रामिंग अनुभव की आवश्यकता नहीं — बिल्कुल शुरुआत से सीखने के लिए!'],
    objectives: [
      'Understand why Python is popular for web, automation, IoT, and AI/ML.',
      'Recognize Python variables, core data types (int, float, str, bool), and indentation rules.',
      'Write and run your first interactive input/output Python program.',
    ],
    objectivesHi: [
      'समझें कि Python वेब, ऑटोमेशन, IoT और AI/ML में क्यों लोकप्रिय है।',
      'Python वेरिएबल, मुख्य डेटा टाइप (int, float, str, bool) और इंडेंटेशन नियम पहचानें।',
      'अपना पहला इंटरैक्टिव इनपुट/आउटपुट Python प्रोग्राम लिखें और चलाएँ।',
    ],
    levels: {
      beginner: {
        summary:
          'Python is a high-level, interpreted programming language designed to read almost like plain English. You do not need curly braces {} or semicolons — clean indentation groups your code automatically.',
        summaryHi:
          'Python एक उच्च-स्तरीय, इंटरप्रेटेड प्रोग्रामिंग भाषा है जो पढ़ने में लगभग आसान अंग्रेज़ी जैसी लगती है। इसमें {} या ; की ज़रूरत नहीं होती — सही इंडेंटेशन (स्पेस) अपने-आप कोड ब्लॉक बनाता है।',
        points: [
          { title: 'Interpreted', titleHi: 'इंटरप्रेटेड', body: 'Executes line by line, making debugging fast for beginners.', bodyHi: 'कोड लाइन-दर-लाइन चलता है, जिससे गलतियाँ ढूँढना आसान होता है।' },
          { title: 'Dynamically Typed', titleHi: 'डायनामिकली टाइप्ड', body: 'You write x = 10 instead of int x = 10; Python figures out the type automatically.', bodyHi: 'आपको int x = 10 नहीं लिखना पड़ता — Python स्वतः डेटा टाइप पहचानता है।' },
        ],
        terms: [
          { term: 'Keyword', meaning: 'Reserved Python word with special meaning (if, for, def, class, True).', meaningHi: 'विशेष अर्थ वाला आरक्षित शब्द (if, for, def, class, True)।' },
          { term: 'Identifier', meaning: 'Name you give a variable, function, or class (e.g., total_marks).', meaningHi: 'वेरिएबल, फ़ंक्शन या क्लास को दिया गया नाम (जैसे total_marks)।' },
        ],
      },
      intermediate: {
        explanation:
          'Every value in Python is an object with a type. Always convert input() strings using int() or float() before performing arithmetic — otherwise "10" + "20" concatenates into "1020" instead of 30!',
        explanationHi:
          'Python में हर मान (value) एक ऑब्जेक्ट है। input() हमेशा string लौटाता है, इसलिए जोड़ने से पहले int() या float() से बदलना ज़रूरी है — वरना "10" + "20" = "1020" हो जाएगा।',
        steps: [
          'Read first number as string using input() and wrap with int().',
          'Read second number using int(input(...)).',
          'Add them and store the sum in result.',
          'Display result using print() and inspect types with type().',
        ],
        stepsHi: [
          'input() से पहला नंबर लेकर int() में बदलें।',
          'इसी तरह दूसरा नंबर int(input(...)) से पढ़ें।',
          'दोनों का योग result में सहेजें।',
          'print() से आउटपुट और type() से डेटा प्रकार देखें।',
        ],
      },
      advanced: {
        explanation:
          'Behind the scenes, CPython compiles your .py source into bytecode (.pyc inside __pycache__) and executes it inside the Python Virtual Machine (PVM). Small integers (-5 to 256) are interned/cached in memory for speed.',
        explanationHi:
          'अंदरूनी स्तर पर CPython आपकी .py फ़ाइल को बाइटकोड (.pyc) में बदलता है और Python Virtual Machine (PVM) में चलाता है। गति के लिए छोटे पूर्णांक (-5 से 256) पहले से कैश किए जाते हैं।',
        useCases: [
          'FastAPI/Django backends, Raspberry Pi IoT scripts (MC203), and Scikit-learn ML pipelines (MC204C).',
        ],
      },
      practical: {
        problem: 'Python – Addition of Two Numbers & Checking Core Data Types',
        problemHi: 'Python – दो संख्याओं का योग और मुख्य डेटा टाइप की जाँच',
        language: 'python',
        code: `a = int(input("Enter first number: "))\nb = int(input("Enter second number: "))\nresult = a + b\nprint("Sum =", result)\nprint(type(a), type(3.14), type("MCA"), type(True))`,
        lineByLine: [
          'a = int(input(...)) -> reads user text and converts it to an integer.',
          'result = a + b -> computes integer addition.',
          'print("Sum =", result) -> prints text followed by the calculated sum.',
          'type(...) -> returns the exact runtime class of each object.',
        ],
        runCommand: 'python3 add_numbers.py',
        sampleInput: `10\n20`,
        expectedOutput: `Enter first number: 10\nEnter second number: 20\nSum = 30\n<class 'int'> <class 'float'> <class 'str'> <class 'bool'>`,
        outputNote: 'Executed and verified on Python 3.12.',
        commonErrors: [
          'Forgetting int() around input() -> gives "1020" instead of 30.',
          'ValueError: invalid literal for int() -> happens if the user types letters like "abc".',
          'IndentationError -> mixing tabs and spaces inconsistently.',
        ],
      },
      assessment: {
        mcqs: [
          {
            question: 'What does input("Enter age: ") return by default in Python 3?',
            options: ['int', 'float', 'str', 'bool'],
            answer: 2,
            explanation: 'input() always returns a string (str) that must be typecast if you need arithmetic.',
          },
          {
            question: 'Which of the following is NOT a valid Python identifier?',
            options: ['student_name', '_count', '2nd_score', 'totalMarks'],
            answer: 2,
            explanation: 'Python identifiers cannot start with a digit (0–9).',
          },
        ],
        shortQuestions: [
          'Why is Python called a dynamically typed language?',
          'List 4 immutable and 2 mutable built-in data types in Python.',
        ],
        longQuestions: [
          'Explain Python keywords, identifiers, operators, and indentation rules with complete code examples.',
        ],
      },
    },
  },

  /* ======================================================================
     MC202 – Unit 2, Topic 6: Comprehensions and Generator Expressions
     ====================================================================== */
  'MC202:2:6': {
    isAuthored: true,
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    diagram: null,
    prerequisites: [
      'Familiarity with Python lists, dictionaries, sets, for loops, and if conditions.',
    ],
    prerequisitesHi: [
      'Python list, dictionary, set, for लूप और if कंडीशन की जानकारी।',
    ],
    objectives: [
      'Write concise list, dictionary, and set comprehensions with optional conditions.',
      'Explain how generator expressions save RAM using lazy evaluation.',
      'Convert multi-line for loops into readable Pythonic comprehensions.',
    ],
    objectivesHi: [
      'शर्तों के साथ संक्षिप्त list, dictionary और set comprehensions लिखें।',
      'समझाएँ कि generator expressions lazy evaluation से RAM कैसे बचाते हैं।',
      'लंबे for लूप को साफ Pythonic comprehensions में बदलें।',
    ],
    levels: {
      beginner: {
        summary:
          'Comprehensions let you build a new list, dictionary, or set in a single readable line instead of writing 4 lines of loop + append(). Generators look similar (using parentheses) but produce values one at a time so they barely use memory.',
        summaryHi:
          'Comprehensions की मदद से आप 4 लाइन के लूप और append() के बजाय एक ही साफ़ लाइन में नई list, dictionary या set बना सकते हैं। Generator एक-एक करके मान देता है, जिससे बहुत कम RAM खर्च होती है।',
        points: [
          { title: 'List Comprehension', titleHi: 'लिस्ट कॉम्प्रिहेन्शन', body: '[expr for item in iterable if condition]', bodyHi: '[expr for item in iterable if condition] से तुरंत नई सूची बनती है।' },
          { title: 'Generator Expression', titleHi: 'जनरेटर एक्सप्रेशन', body: '(expr for item in iterable) — computes lazily on demand.', bodyHi: '(expr for item in iterable) — आवश्यकता पड़ने पर एक-एक मान बनाता है।' },
        ],
        terms: [
          { term: 'Lazy Evaluation', meaning: 'Computing each item only when requested instead of storing all items at once.', meaningHi: 'सभी मान एक साथ बनाने की बजाय ज़रूरत के समय एक-एक मान बनाना।' },
        ],
      },
      intermediate: {
        explanation:
          'Use square brackets [] for a list, curly braces {k: v} for a dict, {v} for a unique set, and parentheses () for a generator. Keep comprehensions short — if logic needs nested try/except or 3 loops, prefer a regular for loop for clarity.',
        explanationHi:
          'लिस्ट के लिए [], डिक्शनरी के लिए {k: v}, सेट के लिए {v}, और जनरेटर के लिए () प्रयोग करें। जटिल लॉजिक के लिए सामान्य for लूप ही बेहतर रहता है।',
        steps: [
          'Squares list: [x * x for x in range(1, 6)]',
          'Filtered dict: {x: x * x for x in range(1, 7) if x % 2 == 0}',
          'Unique set: {x % 3 for x in range(10)}',
          'Lazy generator passed to sum(): sum(x * 2 for x in range(1, 6))',
        ],
        stepsHi: [
          'वर्ग सूची: [x * x for x in range(1, 6)]',
          'फ़िल्टर डिक्शनरी: {x: x * x for x in range(1, 7) if x % 2 == 0}',
          'यूनिक सेट: {x % 3 for x in range(10)}',
          'sum() में जनरेटर: sum(x * 2 for x in range(1, 6))',
        ],
      },
      advanced: {
        explanation:
          'Comprehensions execute slightly faster than manual list.append() loops in CPython because they avoid repeated attribute lookup of append. Generators implement the iterator protocol (__iter__ and __next__), keeping peak memory O(1) even over millions of log lines.',
        explanationHi:
          'CPython में कॉम्प्रिहेन्शन सामान्य append() लूप से थोड़ा तेज़ चलते हैं। जनरेटर iterator प्रोटोकॉल (__iter__, __next__) का पालन करते हैं, इसलिए लाखों रिकॉर्ड पर भी मेमोरी उपयोग O(1) रहता है।',
        useCases: [
          'Streaming multi-GB CSV/log files in MC207 Lab Assignment #15 without running out of RAM.',
        ],
      },
      practical: {
        problem: 'Demonstrate List, Dictionary, Set comprehensions and a Generator expression.',
        problemHi: 'List, Dictionary, Set comprehensions और Generator expression का उपयोग दिखाएँ।',
        language: 'python',
        code: `squares = [x * x for x in range(1, 6)]\neven_map = {x: x * x for x in range(1, 7) if x % 2 == 0}\nunique_mods = {x % 3 for x in range(10)}\ngen_sum = sum(x * 2 for x in range(1, 6))\n\nprint("Squares:", squares)\nprint("Even map:", even_map)\nprint("Unique mods:", sorted(unique_mods))\nprint("Generator doubled sum:", gen_sum)`,
        lineByLine: [
          'squares -> builds [1, 4, 9, 16, 25] immediately in memory.',
          'even_map -> filters even numbers (2, 4, 6) and maps each to its square.',
          'unique_mods -> set automatically removes duplicate remainders.',
          'sum(x * 2 for x in range(1, 6)) -> consumes a generator without building an extra list.',
        ],
        runCommand: 'python3 comprehensions.py',
        sampleInput: 'No user input required',
        expectedOutput: `Squares: [1, 4, 9, 16, 25]\nEven map: {2: 4, 4: 16, 6: 36}\nUnique mods: [0, 1, 2]\nGenerator doubled sum: 30`,
        outputNote: 'Executed and verified on Python 3.12.',
        commonErrors: [
          'Expecting (x for x in range(5)) to create a tuple — it actually creates a generator object!',
          'Calling sum() or list() twice on the same generator — generators are exhausted after one pass.',
        ],
      },
      assessment: {
        mcqs: [
          {
            question: 'What object does (x * x for x in range(5)) create in Python?',
            options: ['Tuple', 'List', 'Generator object', 'Set'],
            answer: 2,
            explanation: 'Parentheses around a comprehension syntax create a lazy generator object, not a tuple.',
          },
          {
            question: 'Which comprehension automatically removes duplicate values?',
            options: ['List comprehension', 'Set comprehension', 'Generator expression', 'String slice'],
            answer: 1,
            explanation: 'Sets only store unique elements, so duplicates are automatically discarded.',
          },
        ],
        shortQuestions: [
          'Compare memory usage of a list comprehension vs a generator expression for 10 million integers.',
        ],
        longQuestions: [
          'Write Python programs demonstrating list, dictionary, and set comprehensions with conditional filtering and explain generators.',
        ],
      },
    },
  },

  /* ======================================================================
     MC203 – Unit 1, Topic 2: IoT Architecture
     ====================================================================== */
  'MC203:1:2': {
    isAuthored: true,
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    diagram: 'iot-architecture',
    prerequisites: ['Basic awareness of sensors, Wi-Fi/Bluetooth, and cloud servers.'],
    prerequisitesHi: ['सेंसर, Wi-Fi/Bluetooth और क्लाउड सर्वर की सामान्य जानकारी।'],
    objectives: [
      'Identify the 4 standard layers of IoT architecture.',
      'Trace how sensor data travels from physical device to mobile/web dashboard.',
      'Match protocols (MQTT, CoAP, HTTP, BLE, Zigbee) to the right layer.',
    ],
    objectivesHi: [
      'IoT आर्किटेक्चर की 4 मुख्य लेयर की पहचान करें।',
      'समझें कि सेंसर डेटा फ़िज़िकल डिवाइस से वेब/मोबाइल डैशबोर्ड तक कैसे पहुँचता है।',
      'MQTT, CoAP, HTTP, BLE और Zigbee जैसे प्रोटोकॉल को सही लेयर से जोड़ें।',
    ],
    levels: {
      beginner: {
        summary:
          'IoT architecture explains how everyday physical objects (like a smart bulb or temperature sensor) sense data, send it safely over the internet, store it in the cloud, and let you control it from your phone.',
        summaryHi:
          'IoT आर्किटेक्चर बताता है कि रोज़मर्रा के उपकरण (जैसे स्मार्ट बल्ब या तापमान सेंसर) डेटा कैसे मापते हैं, इंटरनेट से क्लाउड तक कैसे भेजते हैं और आप उन्हें फ़ोन से कैसे नियंत्रित करते हैं।',
        points: [
          { title: 'Perception Layer', titleHi: 'परसेप्शन लेयर (सेंसर)', body: 'Sensors (DHT11, PIR) measure temperature/motion; actuators (relay, servo) act.', bodyHi: 'सेंसर तापमान/गति मापते हैं और एक्चुएटर कार्य (जैसे लाइट चालू) करते हैं।' },
          { title: 'Network Layer', titleHi: 'नेटवर्क लेयर', body: 'Wi-Fi, Bluetooth/BLE, Zigbee, LoRaWAN, and 4G/5G transport data.', bodyHi: 'Wi-Fi, BLE, Zigbee, LoRaWAN और 4G/5G डेटा पहुँचाते हैं।' },
          { title: 'Processing / Edge & Cloud', titleHi: 'प्रोसेसिंग / क्लाउड लेयर', body: 'Stores, filters, and analyzes data streams (Firebase, AWS IoT, ThingSpeak).', bodyHi: 'डेटा को सहेजता और विश्लेषित करता है (Firebase, AWS IoT, ThingSpeak)।' },
          { title: 'Application Layer', titleHi: 'एप्लिकेशन लेयर', body: 'User-facing smart home dashboards, alerts, and mobile apps.', bodyHi: 'यूज़र डैशबोर्ड, अलर्ट और मोबाइल ऐप।' },
        ],
        terms: [
          { term: 'Actuator', meaning: 'Converts electrical signal into physical action (motor, LED, relay).', meaningHi: 'विद्युत संकेत को भौतिक क्रिया (मोटर, LED, रिले) में बदलने वाला भाग।' },
          { term: 'Gateway', meaning: 'Bridge connecting low-power local sensors (Zigbee/BLE) to the internet.', meaningHi: 'कम पावर वाले लोकल सेंसर को इंटरनेट से जोड़ने वाला ब्रिज।' },
        ],
      },
      intermediate: {
        explanation:
          'Resource-constrained devices prefer lightweight protocols like MQTT (Publish-Subscribe over TCP) or CoAP (RESTful over UDP) instead of heavy HTTP polling. JSON payloads keep messages compact and readable.',
        explanationHi:
          'सीमित मेमोरी/बैटरी वाले IoT उपकरण भारी HTTP के बजाय हल्के प्रोटोकॉल MQTT (Pub-Sub, TCP) या CoAP (UDP) का उपयोग करते हैं।',
        steps: [
          'DHT11 reads temperature = 29.4°C on Raspberry Pi GPIO.',
          'Python script formats reading as JSON: {"temp": 29.4, "unit": "C"}.',
          'Device publishes JSON to MQTT broker topic home/room1/temp.',
          'Cloud app subscribes to that topic, stores history, and updates dashboard charts.',
        ],
        stepsHi: [
          'DHT11 सेंसर Raspberry Pi पर 29.4°C तापमान पढ़ता है।',
          'Python स्क्रिप्ट उसे JSON में बदलती है: {"temp": 29.4, "unit": "C"}।',
          'डिवाइस MQTT ब्रोकर के topic home/room1/temp पर पब्लिश करता है।',
          'क्लाउड ऐप उस डेटा को सहेजकर डैशबोर्ड पर चार्ट अपडेट करता है।',
        ],
      },
      advanced: {
        explanation:
          'In industrial IoT, Edge Computing processes urgent decisions locally (<10 ms latency, e.g., shutting off a gas valve) so safety never depends on internet uptime. Only summarized telemetry moves to the cloud for long-term ML analytics.',
        explanationHi:
          'इंडस्ट्रियल IoT में Edge Computing तुरंत स्थानीय निर्णय (<10 ms) लेता है (जैसे गैस वाल्व बंद करना), ताकि सुरक्षा इंटरनेट पर निर्भर न रहे। केवल सारांश डेटा क्लाउड में जाता है।',
        useCases: ['Smart agriculture soil irrigation, hospital remote patient monitoring, smart street lighting.'],
      },
      practical: {
        problem: 'Serialize a simulated IoT sensor packet as JSON (Python standard library used in Unit 3).',
        problemHi: 'Python के json मॉड्यूल से सेंसर डेटा पैकेट को JSON में बदलें।',
        language: 'python',
        code: `import json\n\nsensor_packet = {\n    "device_id": "rpi-lab-01",\n    "temperature_c": 29.4,\n    "humidity_pct": 62\n}\npayload = json.dumps(sensor_packet)\nprint("MQTT Payload:", payload)`,
        lineByLine: [
          'import json -> built-in Python library for lightweight IoT data format.',
          'sensor_packet -> dictionary representing a sensor reading.',
          'json.dumps(...) -> converts dict into a JSON string ready for MQTT/HTTP.',
        ],
        runCommand: 'python3 iot_packet.py',
        sampleInput: 'Simulated DHT11 reading',
        expectedOutput: `MQTT Payload: {"device_id": "rpi-lab-01", "temperature_c": 29.4, "humidity_pct": 62}`,
        outputNote: 'Matches standard JSON payload format used with Mosquitto, AWS IoT, and Flask APIs.',
        commonErrors: ['Sending raw Python dicts instead of JSON strings over HTTP/MQTT.', 'Confusing HTTP (client-server polling) with MQTT (broker publish-subscribe).'],
      },
      assessment: {
        mcqs: [
          {
            question: 'Which IoT protocol follows the lightweight Publish-Subscribe model over TCP?',
            options: ['SMTP', 'MQTT', 'FTP', 'SNMP'],
            answer: 1,
            explanation: 'MQTT uses a central broker with publish/subscribe topics and tiny packet overhead.',
          },
          {
            question: 'Sensors and actuators belong primarily to which IoT layer?',
            options: ['Application Layer', 'Perception Layer', 'Business Layer', 'Transport Layer'],
            answer: 1,
            explanation: 'The Perception (Sensing) layer interacts directly with the physical world.',
          },
        ],
        shortQuestions: ['Differentiate between a Sensor and an Actuator with two examples each.'],
        longQuestions: ['Explain the 4-layer IoT architecture with a neat diagram and real-world Smart Home flow.'],
      },
    },
  },

  /* ======================================================================
     MC206 – Unit 1, Topic 3: 7Cs of Communication
     ====================================================================== */
  'MC206:1:3': {
    isAuthored: true,
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    diagram: 'comm-7cs',
    prerequisites: ['Basic familiarity with everyday emails or workplace messages.'],
    prerequisitesHi: ['सामान्य ईमेल या कार्यस्थल संदेशों की बुनियादी समझ।'],
    objectives: [
      'Trace the Sender-Message-Channel-Receiver-Feedback communication loop.',
      'Apply all 7Cs of effective communication to real IT emails and stand-ups.',
    ],
    objectivesHi: [
      'Sender-Message-Channel-Receiver-Feedback संचार चक्र को समझें।',
      'वास्तविक IT ईमेल और मीटिंग में 7Cs लागू करें।',
    ],
    levels: {
      beginner: {
        summary:
          'Communication succeeds only when the receiver understands the exact meaning the sender intended. The 7Cs checklist guarantees your emails, reports, and client updates are professional and misunderstanding-free.',
        summaryHi:
          'संचार तभी सफल है जब प्राप्तकर्ता वही अर्थ समझे जो भेजने वाला कहना चाहता है। 7Cs चेकलिस्ट सुनिश्चित करती है कि आपके ईमेल, रिपोर्ट और क्लाइंट अपडेट स्पष्ट और प्रभावी हों।',
        points: [
          { title: 'Clear & Concise', titleHi: 'स्पष्ट व संक्षिप्त (Clear & Concise)', body: 'One main idea per message; remove filler words.', bodyHi: 'सरल भाषा में मुख्य बात सीधे लिखें।' },
          { title: 'Concrete & Correct', titleHi: 'ठोस व सही (Concrete & Correct)', body: 'Back statements with exact dates, numbers, and error-free grammar.', bodyHi: 'सटीक तारीख, आँकड़ों और सही व्याकरण का प्रयोग करें।' },
          { title: 'Coherent, Complete & Courteous', titleHi: 'सुसंगत, पूर्ण व विनम्र', body: 'Logical flow, all required facts (who/what/when), and respectful tone.', bodyHi: 'तार्किक क्रम, पूरी जानकारी और सम्मानजनक लहजा।' },
        ],
        terms: [
          { term: 'Feedback', meaning: 'Receiver\'s reply confirming the message was understood.', meaningHi: 'प्राप्तकर्ता की प्रतिक्रिया जिससे समझ की पुष्टि हो।' },
          { term: 'Noise (Barrier)', meaning: 'Anything that distorts the message — jargon, distractions, poor audio.', meaningHi: 'कोई भी रुकावट — कठिन शब्द, शोर या ख़राब ऑडियो।' },
        ],
      },
      intermediate: {
        explanation: 'Compare a weak vs 7C-compliant IT status email:',
        explanationHi: 'कमज़ोर और 7Cs-अनुपालक IT ईमेल की तुलना करें:',
        steps: [
          'Weak: "Hey, the login thing broke maybe tomorrow fixed idk pls tell client."',
          '7Cs: "Hi Priya, the /api/login timeout issue (HTTP 504) is reproducible on staging. Root cause is an expired Redis token. Fix will be deployed today by 5:00 PM IST. Please notify the client after our QA sign-off. Thanks, Aarav."',
        ],
        stepsHi: [
          'कमज़ोर: "लॉगिन वाला बग आ गया, शायद कल ठीक होगा।"',
          '7Cs: "नमस्ते प्रिया, स्टेजिंग पर /api/login में HTTP 504 टाइमआउट आ रहा है। कारण एक्सपायर्ड Redis टोकन है। आज शाम 5:00 बजे तक फिक्स डिप्लॉय होगा। कृपया QA पुष्टि के बाद क्लाइंट को सूचित करें। धन्यवाद, आरव।"',
        ],
      },
      advanced: {
        explanation:
          'In distributed Agile teams across time zones, asynchronous clarity saves hours of meetings. Always include context, decision options, owner, and deadline so teammates can reply decisively without back-and-forth pings.',
        explanationHi:
          'अलग-अलग टाइम ज़ोन वाली एजाइल टीमों में स्पष्ट लिखित संचार कई मीटिंग बचाता है। हमेशा संदर्भ, विकल्प, ज़िम्मेदार व्यक्ति और समय-सीमा शामिल करें।',
        useCases: ['Incident post-mortems, Sprint Review demos, SRS sign-off emails, and HR interviews.'],
      },
      practical: {
        problem: 'Draft a 7Cs-compliant email requesting a 1-day deadline extension for an academic lab submission.',
        problemHi: 'लैब सबमिशन की 1 दिन समय-सीमा बढ़ाने के लिए 7Cs के अनुरूप ईमेल लिखें।',
        language: 'text',
        code: `Subject: Request for 1-Day Extension – MC207 Python Lab Submission\n\nDear Prof. Sharma,\n\nI have completed 13 of 15 assignments for MC207 (Python Programming Lab).\nDue to a network outage during file verification, I request a 1-day extension\nto submit the final CSV & multithreading programs by Friday, 5:00 PM.\n\nThank you for your consideration.\nBest regards,\nAnanya Verma (MCA Sem II, Roll 26MCA014)`,
        lineByLine: [
          'Clear Subject -> tells course code and purpose immediately.',
          'Concrete progress -> states 13/15 done, exact reason, and new deadline.',
          'Courteous closing -> respectful tone with full identification.',
        ],
        runCommand: 'Use as email template',
        sampleInput: '1-day extension scenario',
        expectedOutput: 'Concise, complete, polite email ready to send in < 100 words.',
        outputNote: 'No fluff, exact facts, clear ask.',
        commonErrors: ['Vague subject lines like "Help" or "Urgent".', 'Blaming others or writing overly long emotional paragraphs.'],
      },
      assessment: {
        mcqs: [
          {
            question: 'Which "C" emphasizes backing claims with specific facts, dates, and figures?',
            options: ['Courteous', 'Concrete', 'Concise', 'Coherent'],
            answer: 1,
            explanation: 'Concrete communication replaces vague statements with exact data and examples.',
          },
          {
            question: 'Which element completes the communication cycle by confirming understanding?',
            options: ['Noise', 'Feedback', 'Jargon', 'Channel'],
            answer: 1,
            explanation: 'Feedback closes the loop between Receiver and Sender.',
          },
        ],
        shortQuestions: ['List all 7Cs of Communication and explain any three with IT examples.'],
        longQuestions: ['Rewrite a poorly written project delay email using all 7Cs and explain each improvement.'],
      },
    },
  },
};
