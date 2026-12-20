#!/usr/bin/env node

import { parseArgs } from 'node:util';
import { createRequire } from 'node:module';
import { greet } from '../lib/greet.js';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

const { values, positionals } = parseArgs({
  options: {
    help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'v' },
  },
  allowPositionals: true,
});

const command = positionals[0];

if (values.version) {
  console.log(pkg.version);
  process.exit(0);
}

if (values.help || command === 'help' || !command) {
  printHelp();
  process.exit(0);
}

switch (command) {
  case 'greet': {
    const name = positionals[1] || 'World';
    console.log(greet(name));
    break;
  }
  default:
    console.error(`Unknown command: ${command}`);
    printHelp();
    process.exit(1);
}

function printHelp() {
  console.log(`
${pkg.name} v${pkg.version}

Usage:
  my-cli <command> [options]

Commands:
  greet [name]   Greet someone (default: World)
  help           Show this help message

Options:
  -h, --help     Show help
  -v, --version  Show version number

Examples:
  my-cli greet
  my-cli greet Doubao
`);
}
