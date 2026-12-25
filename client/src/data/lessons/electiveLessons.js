/**
 * Flagship Authored 5-Level Bilingual Lessons for Elective Tracks (Phase 4)
 * Keys use format: "<COURSE_CODE>:<UNIT_NUMBER>:<TOPIC_INDEX_1_BASED>"
 */

export const ELECTIVE_LESSONS = {
  /* ======================================================================
     MC204B – Unit 2, Topic 2: Virtual DOM & Reconciliation
     ====================================================================== */
  'MC204B:2:2': {
    isAuthored: true,
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    diagram: 'virtual-dom',
    prerequisites: [
      'Basic HTML DOM tree concept (elements like <div>, <p>, <button>).',
      'Basic JavaScript functions and React JSX syntax.',
    ],
    prerequisitesHi: [
      'HTML DOM ट्री की सामान्य समझ (<div>, <p>, <button>)।',
      'बेसिक JavaScript फ़ंक्शन और React JSX सिंटैक्स।',
    ],
    objectives: [
      'Explain why updating the real browser DOM repeatedly is expensive.',
      'Trace React\'s Virtual DOM diffing and reconciliation steps.',
      'Explain why unique key props matter in rendered lists.',
    ],
    objectivesHi: [
      'समझाएँ कि वास्तविक ब्राउज़र DOM को बार-बार बदलना धीमा क्यों होता है।',
      'React की Virtual DOM diffing और reconciliation प्रक्रिया समझें।',
      'लिस्ट रेंडर करते समय यूनिक key prop का महत्व बताएँ।',
    ],
    levels: {
      beginner: {
        summary:
          'Imagine editing a textbook: instead of tearing out and reprinting the entire book every time you fix one typo, an editor marks only the changed word on a draft copy and updates that single page. React\'s Virtual DOM works the same way — it is a lightweight JavaScript draft of the real UI.',
        summaryHi:
          'मान लें किसी किताब में एक शब्द सुधारना हो तो पूरी किताब दोबारा छापने के बजाय केवल वही पन्ना बदला जाता है। React का Virtual DOM भी वास्तविक वेबपेज की एक हल्की JavaScript कॉपी है।',
        points: [
          { title: 'Real DOM', titleHi: 'रियल DOM', body: 'Browser\'s live tree; frequent updates trigger costly layout & repaint.', bodyHi: 'ब्राउज़र का असली ट्री; बार-बार बदलने से री-लेआउट/री-पेंट धीमा होता है।' },
          { title: 'Virtual DOM', titleHi: 'वर्चुअल DOM', body: 'Fast in-memory JS object tree that React diffs before committing minimal patches.', bodyHi: 'मेमोरी में हल्का JS ट्री जिसकी तुलना करके React केवल आवश्यक बदलाव लागू करता है।' },
        ],
        terms: [
          { term: 'Reconciliation', meaning: 'Algorithm comparing old and new Virtual DOM trees to find minimum edits.', meaningHi: 'पुराने व नए Virtual DOM की तुलना करके कम से कम बदलाव खोजने की एल्गोरिथ्म।' },
          { term: 'Key Prop', meaning: 'Stable unique ID helping React identify which list item changed, moved, or deleted.', meaningHi: 'यूनिक ID जिससे React लिस्ट के आइटम की सटीक पहचान करता है।' },
        ],
      },
      intermediate: {
        explanation:
          'When state changes (e.g., setCount(c => c + 1)), React builds a new Virtual DOM tree, compares (diffs) it with the previous snapshot in O(n) heuristic time, batches changes, and applies only the modified text/attribute to the real DOM.',
        explanationHi:
          'जब भी state बदलती है, React नया Virtual DOM बनाता है, पुराने से O(n) में तुलना (diffing) करता है और केवल बदला हुआ हिस्सा ही असली DOM में अपडेट करता है।',
        steps: [
          'State or prop updates trigger component re-render.',
          'React generates new Virtual DOM tree.',
          'Diffing algorithm compares element types & keys.',
          'Commit phase applies minimal surgical patches to the Real DOM.',
        ],
        stepsHi: [
          'State या prop बदलने पर री-रेंडर शुरू होता है।',
          'React नया Virtual DOM ट्री बनाता है।',
          'Diffing एल्गोरिथ्म तत्व और key की तुलना करती है।',
          'Commit चरण केवल न्यूनतम बदलाव रियल DOM में लगाता है।',
        ],
      },
      advanced: {
        explanation:
          'Modern React (16+) uses the Fiber architecture: reconciliation work is broken into small interruptible units (fibers) so animations and typing remain smooth even during large state updates (concurrent rendering).',
        explanationHi:
          'आधुनिक React (16+) Fiber आर्किटेक्चर का उपयोग करता है, जो reconciliation को छोटे रोकने योग्य (interruptible) हिस्सों में बाँटकर UI को स्मूद रखता है।',
        useCases: ['Real-time dashboards, collaborative tables, and live search filtering without jank.'],
      },
      practical: {
        problem: 'Render a dynamic list using stable keys so React reconciles items accurately.',
        problemHi: 'स्थिर keys के साथ डायनामिक लिस्ट रेंडर करें ताकि React सही reconciliation करे।',
        language: 'jsx',
        code: `function TopicList({ topics }) {\n  return (\n    <ul>\n      {topics.map((topic) => (\n        <li key={topic.id}>{topic.title}</li>\n      ))}\n    </ul>\n  );\n}`,
        lineByLine: [
          'topics.map(...) -> creates one <li> Virtual DOM element per topic.',
          'key={topic.id} -> lets React track each item reliably even after reordering.',
          'Only changed <li> nodes get updated in the real DOM.',
        ],
        runCommand: 'Import inside a Vite React component & run npm run dev',
        sampleInput: 'topics = [{id:"t1", title:"OS"}, {id:"t2", title:"Python"}]',
        expectedOutput: `<ul>\n  <li>OS</li>\n  <li>Python</li>\n</ul>`,
        outputNote: 'Adding a 3rd item updates only the new <li> node instead of rebuilding the whole list.',
        commonErrors: ['Using array index as key when items can be inserted/reordered (causes stale state bugs).'],
      },
      assessment: {
        mcqs: [
          {
            question: 'What is the process of comparing old and new Virtual DOM trees called?',
            options: ['Hydration', 'Reconciliation', 'Compilation', 'Memoization'],
            answer: 1,
            explanation: 'Reconciliation diffs the old and new Virtual DOM trees to compute minimal DOM patches.',
          },
          {
            question: 'Why should you avoid array index as a React list key for reorderable lists?',
            options: ['It causes syntax errors', 'Indexes shift on insert/delete, breaking item identity', 'Keys must be integers only', 'It disables CSS'],
            answer: 1,
            explanation: 'Stable IDs preserve component state and DOM identity across reordering.',
          },
        ],
        shortQuestions: ['Differentiate between Real DOM and Virtual DOM in 3 concise points.'],
        longQuestions: ['Explain React\'s Reconciliation algorithm and Fiber architecture with a diagram.'],
      },
    },
  },

  /* ======================================================================
     MC204C – Unit 3, Topic 1: Linear Regression & Gradient Descent
     ====================================================================== */
  'MC204C:3:1': {
    isAuthored: true,
    difficulty: 'Intermediate',
    estimatedMinutes: 28,
    diagram: 'linear-regression',
    prerequisites: [
      'Basic algebra (straight line equation y = mx + b) and basic derivatives.',
      'Familiarity with Python loops and lists.',
    ],
    prerequisitesHi: [
      'सामान्य बीजगणित (सीधी रेखा y = mx + b) और बुनियादी अवकलन (derivative)।',
      'Python लूप और लिस्ट की समझ।',
    ],
    objectives: [
      'Formulate single-variable Linear Regression (ŷ = mx + b) and Mean Squared Error (MSE) cost function.',
      'Explain how Gradient Descent updates m and b iteratively to minimize cost.',
      'Implement Gradient Descent from scratch in Python and verify convergence.',
    ],
    objectivesHi: [
      'एक-चर Linear Regression (ŷ = mx + b) और MSE कॉस्ट फंक्शन लिखें।',
      'समझाएँ कि Gradient Descent कैसे m और b को सुधारकर त्रुटि घटाता है।',
      'Python में स्क्रैच से Gradient Descent चलाएँ और परिणाम सत्यापित करें।',
    ],
    levels: {
      beginner: {
        summary:
          'Linear Regression draws the single straight line that best passes through historical data points so you can predict a continuous number (like house price or exam score). Gradient Descent is like walking downhill in fog: at each step you move slightly downward until you reach the lowest error valley.',
        summaryHi:
          'Linear Regression डेटा बिंदुओं के बीच से सबसे अच्छी सीधी रेखा खींचता है ताकि हम किसी निरंतर मान (जैसे घर की कीमत या परीक्षा अंक) की भविष्यवाणी कर सकें। Gradient Descent कोहरे में पहाड़ से नीचे उतरने जैसा है।',
        points: [
          { title: 'Hypothesis Line', titleHi: 'हाइपोथेसिस रेखा', body: 'ŷ = m·x + b (m = slope/weight, b = intercept/bias).', bodyHi: 'ŷ = m·x + b (m = ढलान/वेट, b = इंटरसेप्ट/बायस)।' },
          { title: 'Cost Function (MSE)', titleHi: 'कॉस्ट फंक्शन (MSE)', body: 'Measures average squared gap between real y and predicted ŷ.', bodyHi: 'असली y और अनुमानित ŷ के बीच औसत वर्ग त्रुटि मापता है।' },
        ],
        terms: [
          { term: 'Learning Rate (α)', meaning: 'Step size per update — too small is slow; too large overshoots.', meaningHi: 'हर चरण का आकार — बहुत छोटा धीमा होगा और बहुत बड़ा उछलकर चूक सकता है।' },
        ],
      },
      intermediate: {
        explanation:
          'Compute gradients (partial derivatives of MSE) with respect to m and b: ∂J/∂m = (-2/n)·Σx(y − ŷ), ∂J/∂b = (-2/n)·Σ(y − ŷ). Then update m := m − α·(∂J/∂m) and b := b − α·(∂J/∂b) for several epochs until MSE approaches 0.',
        explanationHi:
          'MSE के आंशिक अवकलन (gradients) निकालकर हर epoch में m और b को थोड़ा-थोड़ा सुधारते हैं: m := m − α·(∂J/∂m), b := b − α·(∂J/∂b)।',
        steps: [
          'Dataset follows y = 2x + 1: X = [1, 2, 3, 4], y = [3, 5, 7, 9].',
          'Start at m = 0, b = 0, learning rate α = 0.1.',
          'Repeat 200 gradient updates; MSE shrinks close to 0.000000.',
          'Model converges to m ≈ 2.0002, b ≈ 0.9993 -> predicts y(5) ≈ 11.0005!',
        ],
        stepsHi: [
          'डेटा y = 2x + 1 का अनुसरण करता है: X = [1, 2, 3, 4], y = [3, 5, 7, 9]।',
          'm = 0, b = 0, α = 0.1 से शुरू करें।',
          '200 अपडेट के बाद MSE लगभग 0.000000 तक घट जाता है।',
          'मॉडल m ≈ 2.0002, b ≈ 0.9993 सीखकर x=5 पर ≈ 11.0005 बताता है!',
        ],
      },
      advanced: {
        explanation:
          'MSE for linear regression is strictly convex, meaning Gradient Descent reaches the global minimum reliably. Feature scaling (StandardScaler / MinMax) prevents elongated contours and speeds convergence dramatically on multi-variable datasets.',
        explanationHi:
          'Linear Regression का MSE फंक्शन convex होता है, इसलिए Gradient Descent सुरक्षित रूप से global minimum तक पहुँचता है। Feature scaling से बहु-चर डेटा पर कन्वर्जेंस तेज़ हो जाता है।',
        useCases: ['Sales forecasting, demand prediction, energy load estimation, and baseline ML benchmarking.'],
      },
      practical: {
        problem: 'Train a single-variable Linear Regression model using Gradient Descent in pure Python.',
        problemHi: 'शुद्ध Python में Gradient Descent से Linear Regression मॉडल ट्रेन करें।',
        language: 'python',
        code: `X = [1, 2, 3, 4]\ny = [3, 5, 7, 9]  # true line: y = 2x + 1\nm, b, lr, epochs = 0.0, 0.0, 0.1, 200\nn = len(X)\n\nfor _ in range(epochs):\n    preds = [m * x + b for x in X]\n    dm = (-2 / n) * sum(x * (yi - pi) for x, yi, pi in zip(X, y, preds))\n    db = (-2 / n) * sum(yi - pi for yi, pi in zip(y, preds))\n    m -= lr * dm\n    b -= lr * db\n\nmse = sum((yi - (m * x + b)) ** 2 for x, yi in zip(X, y)) / n\nprint(f"m={m:.4f}, b={b:.4f}, MSE={mse:.6f}, predict(5)={m * 5 + b:.4f}")`,
        lineByLine: [
          'preds -> current predictions m*x + b for all training points.',
          'dm, db -> exact MSE partial derivatives guiding downhill movement.',
          'm -= lr * dm -> updates slope against gradient direction.',
        ],
        runCommand: 'python3 gradient_descent.py',
        sampleInput: 'X=[1,2,3,4], y=[3,5,7,9], lr=0.1, epochs=200',
        expectedOutput: `m=2.0002, b=0.9993, MSE=0.000000, predict(5)=11.0005`,
        outputNote: 'Executed and verified on Python 3.12.',
        commonErrors: ['Setting learning rate too high (e.g., lr=1.0) causes MSE to explode to infinity.'],
      },
      assessment: {
        mcqs: [
          {
            question: 'What happens if the learning rate α in Gradient Descent is way too large?',
            options: ['Instant perfect fit', 'Cost oscillates or diverges', 'Zero memory usage', 'Converts model to KNN'],
            answer: 1,
            explanation: 'Oversized steps overshoot the minimum valley and cause loss to diverge.',
          },
          {
            question: 'Which cost function is standard for Linear Regression?',
            options: ['Mean Squared Error (MSE)', 'Gini Impurity', 'Entropy', 'Silhouette Score'],
            answer: 0,
            explanation: 'MSE penalizes squared residuals and forms a smooth convex surface for regression.',
          },
        ],
        shortQuestions: ['State the role of m, b, and α in Linear Regression with Gradient Descent.'],
        longQuestions: ['Derive the gradient update equations for Linear Regression MSE and trace 2 iterations by hand.'],
      },
    },
  },
};
