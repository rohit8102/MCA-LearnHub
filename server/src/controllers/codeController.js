const { spawn, execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);

const MAX_CODE_LENGTH = 20000;
const MAX_STDIN_LENGTH = 4000;
const MAX_OUTPUT_BYTES = 64000;
const EXECUTION_TIMEOUT_MS = 4000;

let cachedRuntimes = null;

/**
 * Detects installed Python 3 and Node.js runtime versions once and caches them.
 */
async function detectRuntimes() {
  if (cachedRuntimes) return cachedRuntimes;

  const runtimes = {
    python: { available: false, version: null },
    javascript: { available: true, version: process.version },
  };

  try {
    const { stdout, stderr } = await execFileAsync('python3', ['--version'], {
      timeout: 2000,
    });
    runtimes.python = {
      available: true,
      version: (stdout || stderr).trim(),
    };
  } catch {
    runtimes.python = { available: false, version: null };
  }

  cachedRuntimes = runtimes;
  return runtimes;
}

/**
 * GET /api/code/runtimes
 * Returns real available execution environments on this machine.
 */
async function getRuntimes(req, res) {
  const runtimes = await detectRuntimes();
  res.status(200).json({
    success: true,
    timeoutMs: EXECUTION_TIMEOUT_MS,
    runtimes,
  });
}

/**
 * Runs source code in an isolated child process with a strict timeout,
 * sanitized environment, and capped output buffers.
 */
function executeProcess(command, args, stdinText) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    let stdout = '';
    let stderr = '';
    let truncated = false;
    let timedOut = false;
    let finished = false;

    const child = spawn(command, args, {
      stdio: ['pipe', 'pipe', 'pipe'],
      // Never leak backend secrets (MONGODB_URI, JWT_SECRET, etc.) to child code
      env: {
        PATH: process.env.PATH || '/usr/local/bin:/usr/bin:/bin',
        PYTHONDONTWRITEBYTECODE: '1',
      },
    });

    const timer = setTimeout(() => {
      if (!finished) {
        timedOut = true;
        child.kill('SIGKILL');
      }
    }, EXECUTION_TIMEOUT_MS);

    child.stdout.on('data', (chunk) => {
      if (stdout.length < MAX_OUTPUT_BYTES) {
        stdout += chunk.toString('utf8');
        if (stdout.length > MAX_OUTPUT_BYTES) {
          stdout = stdout.slice(0, MAX_OUTPUT_BYTES);
          truncated = true;
        }
      }
    });

    child.stderr.on('data', (chunk) => {
      if (stderr.length < MAX_OUTPUT_BYTES) {
        stderr += chunk.toString('utf8');
        if (stderr.length > MAX_OUTPUT_BYTES) {
          stderr = stderr.slice(0, MAX_OUTPUT_BYTES);
          truncated = true;
        }
      }
    });

    child.on('error', (error) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({
        stdout: '',
        stderr: `Failed to start runtime: ${error.message}`,
        exitCode: 1,
        timedOut: false,
        truncated: false,
        durationMs: Date.now() - startTime,
      });
    });

    child.on('close', (exitCode) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({
        stdout,
        stderr,
        exitCode: exitCode ?? 1,
        timedOut,
        truncated,
        durationMs: Date.now() - startTime,
      });
    });

    if (stdinText && stdinText.length > 0) {
      child.stdin.write(stdinText);
    }
    child.stdin.end();
  });
}

/**
 * POST /api/code/run
 * Body: { language: "python" | "javascript", code: string, stdin?: string }
 * Executes real code on the local study server and returns genuine output.
 */
async function runCode(req, res) {
  const { language, code, stdin = '' } = req.body || {};

  if (language !== 'python' && language !== 'javascript') {
    return res.status(400).json({
      success: false,
      message: 'Unsupported language. Use "python" or "javascript".',
    });
  }

  if (typeof code !== 'string' || code.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Please provide non-empty source code to execute.',
    });
  }

  if (code.length > MAX_CODE_LENGTH) {
    return res.status(400).json({
      success: false,
      message: `Code exceeds maximum allowed length (${MAX_CODE_LENGTH} characters).`,
    });
  }

  if (typeof stdin !== 'string' || stdin.length > MAX_STDIN_LENGTH) {
    return res.status(400).json({
      success: false,
      message: `Input exceeds maximum allowed length (${MAX_STDIN_LENGTH} characters).`,
    });
  }

  const runtimes = await detectRuntimes();

  if (language === 'python' && !runtimes.python.available) {
    return res.status(503).json({
      success: false,
      message: 'Python 3 runtime is not installed on the server.',
    });
  }

  const result =
    language === 'python'
      ? await executeProcess('python3', ['-I', '-u', '-c', code], stdin)
      : await executeProcess(process.execPath, ['--no-warnings', '-e', code], stdin);

  return res.status(200).json({
    success: true,
    language,
    runtime:
      language === 'python' ? runtimes.python.version : `Node.js ${runtimes.javascript.version}`,
    ...result,
  });
}

module.exports = {
  getRuntimes,
  runCode,
};
