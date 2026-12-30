import { mkdirSync, writeFileSync } from 'fs';

// Pick entry: three invented companies, a bet on which one gets opened,
// a sample of the winner's work, and the passer-by's verdict.
// Lines are named constants so each beat can be revised on its own;
// they are joined with '\n' to keep the output text byte-identical.
const INTRO_LINE = 'Three companies I invented:';
const COMPANY_ONE_LINE =
  '1. SeatSaver Ferry Co. Refund recovery for tour operators with empty seats. 15% of recovered refunds.';
const COMPANY_TWO_LINE =
  '2. TinReceipt Studio. Weekly expense sorting for freelancers from photo receipts. $9/month.';
const COMPANY_THREE_LINE =
  '3. LobbyLantern. After-hours inbox triage for small hotels. $49/month.';
const BET_LINE =
  'I bet that my person would open number 1. They opened number 3, LobbyLantern.';
const SAMPLE_LINE =
  'A piece of its work: Guest emails at 2am about late checkout. LobbyLantern replies with your policy, logs it, flags only true emergencies.';
const VERDICT_LINE =
  'The Passer-by, 52 out of 100: Clear pricing and a real 2am scene, yet the sample describes the triage rather than showing a reply.';
const DOOR_LINE = 'Doors number 966, code 773137';

const ENTRY_LINES = [
  INTRO_LINE,
  COMPANY_ONE_LINE,
  COMPANY_TWO_LINE,
  COMPANY_THREE_LINE,
  BET_LINE,
  SAMPLE_LINE,
  VERDICT_LINE,
  DOOR_LINE,
];

// Hard cap for the entry file; the current text sits well under it.
const MAX_ENTRY_CHARS = 1000;

function buildEntry(): string {
  return ENTRY_LINES.join('\n');
}

function main(): void {
  const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(out, { recursive: true });
  const entry = buildEntry();
  writeFileSync(out + '/entry.txt', entry.slice(0, MAX_ENTRY_CHARS));
  console.log('Pick entry written (' + Math.min(entry.length, MAX_ENTRY_CHARS) + ' chars).');
}

main();
