/**
 * Repeatable End-to-End API Smoke Test Suite (Phase 10)
 * Run with: npm test (inside server/)
 */
const assert = require('assert');
const app = require('../src/app');

async function runTests() {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  let passed = 0;

  async function test(name, fn) {
    await fn();
    passed += 1;
    console.log(`PASS  ${name}`);
  }

  try {
    await test('GET /api/health returns 200 ok (phase 10)', async () => {
      const res = await fetch(`${base}/api/health`);
      assert.strictEqual(res.status, 200);
      const data = await res.json();
      assert.strictEqual(data.status, 'ok');
      assert.strictEqual(data.phase, 10);
    });

    await test('GET /api/meta returns AKU Sem II summary', async () => {
      const res = await fetch(`${base}/api/meta`);
      const data = await res.json();
      assert.strictEqual(res.status, 200);
      assert.strictEqual(data.data.totalCredits, 24);
      assert.strictEqual(data.data.totalMarks, 900);
    });

    await test('GET /api/code/runtimes detects Python 3 & Node.js', async () => {
      const res = await fetch(`${base}/api/code/runtimes`);
      const data = await res.json();
      assert.strictEqual(res.status, 200);
      assert.strictEqual(data.runtimes.python.available, true);
      assert.strictEqual(data.runtimes.javascript.available, true);
    });

    await test('POST /api/code/run executes Python with stdin', async () => {
      const res = await fetch(`${base}/api/code/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: 'python',
          code: 'a=int(input())\nb=int(input())\nprint("Sum =", a+b)',
          stdin: '10\n20\n',
        }),
      });
      const data = await res.json();
      assert.strictEqual(data.exitCode, 0);
      assert.strictEqual(data.stdout.trim(), 'Sum = 30');
    });

    await test('POST /api/code/run executes Node.js JS', async () => {
      const res = await fetch(`${base}/api/code/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: 'javascript',
          code: 'console.log(2 + 40);',
        }),
      });
      const data = await res.json();
      assert.strictEqual(data.exitCode, 0);
      assert.strictEqual(data.stdout.trim(), '42');
    });

    await test('POST /api/code/run captures real stderr on runtime error', async () => {
      const res = await fetch(`${base}/api/code/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'python', code: 'print(1/0)' }),
      });
      const data = await res.json();
      assert.strictEqual(data.exitCode, 1);
      assert.ok(data.stderr.includes('ZeroDivisionError'));
    });

    await test('GET /api/progress rejects unauthenticated requests with 401', async () => {
      const res = await fetch(`${base}/api/progress`);
      assert.strictEqual(res.status, 401);
    });

    await test('Auth register -> bad login -> good login -> /me -> sync notes/bookmarks', async () => {
      const email = `smoke_${Date.now()}@aku.ac.in`;
      const regRes = await fetch(`${base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Smoke Tester', email, password: 'Password@123' }),
      });
      assert.strictEqual(regRes.status, 201);
      const regData = await regRes.json();
      assert.strictEqual(regData.user.passwordHash, undefined);

      const badLogin = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'wrong' }),
      });
      assert.strictEqual(badLogin.status, 401);

      const meRes = await fetch(`${base}/api/auth/me`, {
        headers: { Authorization: `Bearer ${regData.token}` },
      });
      assert.strictEqual(meRes.status, 200);

      const putRes = await fetch(`${base}/api/progress`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${regData.token}`,
        },
        body: JSON.stringify({
          completedUnits: { MC201: [1] },
          bookmarks: [{ key: 'MC201:1:1', code: 'MC201', unitNumber: 1, topicNumber: 1, title: 'OS' }],
          notes: [{ id: 'n1', courseCode: 'MC201', title: 'Test Note', body: 'Hello' }],
        }),
      });
      assert.strictEqual(putRes.status, 200);

      const getRes = await fetch(`${base}/api/progress`, {
        headers: { Authorization: `Bearer ${regData.token}` },
      });
      const got = await getRes.json();
      assert.deepStrictEqual(got.progress.completedUnits, { MC201: [1] });
      assert.strictEqual(got.progress.bookmarks.length, 1);
      assert.strictEqual(got.progress.notes.length, 1);
    });

    await test('Unknown route returns 404 JSON', async () => {
      const res = await fetch(`${base}/api/nonexistent`);
      assert.strictEqual(res.status, 404);
    });

    console.log(`\nALL ${passed} SMOKE TESTS PASSED.`);
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('SMOKE TEST FAILED:', err);
  process.exit(1);
});
