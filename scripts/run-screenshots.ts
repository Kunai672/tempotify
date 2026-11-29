#!/usr/bin/env node

import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DEV_PORT = 3000;
const BASE_URL = `http://localhost:${DEV_PORT}`;

function waitForServer(port: number, timeout = 60000): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      http.get(`http://localhost:${port}`, (res) => {
        if (res.statusCode === 200) {
          resolve();
        } else {
          retry();
        }
      }).on('error', retry);
    };
    const retry = () => {
      if (Date.now() - start > timeout) {
        reject(new Error(`Server did not start within ${timeout}ms`));
        return;
      }
      setTimeout(check, 500);
    };
    check();
  });
}

async function main() {
  console.log('Starting Next.js dev server...');
  
  // Kill any existing process on port 3000
  try {
    const { spawn } = await import('child_process');
    spawn('lsof', ['-ti:3000', '|', 'xargs', 'kill', '-9'], { shell: true });
    await new Promise(r => setTimeout(r, 1000));
  } catch {}
  
  console.log('Starting Next.js dev server...');
  
  // Start dev server
  const devServer = spawn('npm', ['run', 'dev'], {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, PORT: String(DEV_PORT) },
  });

  let serverReady = false;
  devServer.stdout?.on('data', (data) => {
    const output = data.toString();
    if (output.includes('Ready') || output.includes('Local:')) {
      serverReady = true;
    }
    process.stdout.write(data);
  });
  devServer.stderr?.on('data', (data) => {
    process.stderr.write(data);
  });

  try {
    await waitForServer(DEV_PORT);
    console.log('\nDev server ready. Running Playwright tests...\n');

    // Run Playwright tests
    const playwright = spawn('npx', ['playwright', 'test', 'tests/generate-screenshots.spec.ts', '--reporter=line'], {
      cwd: process.cwd(),
      stdio: 'inherit',
      env: { ...process.env, SCREENSHOT_BASE_URL: BASE_URL },
    });

    await new Promise<void>((resolve, reject) => {
      playwright.on('close', (code) => {
        if (code === 0) {
          resolve();
        } else {
          reject(new Error(`Playwright exited with code ${code}`));
        }
      });
      playwright.on('error', reject);
    });

    console.log('\nAll screenshots generated successfully!');
  } finally {
    console.log('Stopping dev server...');
    devServer.kill('SIGTERM');
    await new Promise(r => setTimeout(r, 1000));
  }
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});