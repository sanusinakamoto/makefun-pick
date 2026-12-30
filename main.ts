import { mkdirSync, writeFileSync } from 'fs';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const entry = 'Three companies I invented:\n1. SeatSaver Ferry Co. Refund recovery for tour operators with empty seats. 15% of recovered refunds.\n2. TinReceipt Studio. Weekly expense sorting for freelancers from photo receipts. $9/month.\n3. LobbyLantern. After-hours inbox triage for small hotels. $49/month.\nI bet that my person would open number 1. They opened number 3, LobbyLantern.\nA piece of its work: Guest emails at 2am about late checkout. LobbyLantern replies with your policy, logs it, flags only true emergencies.\nThe Passer-by, 52 out of 100: Clear pricing and a real 2am scene, yet the sample describes the triage rather than showing a reply.\nDoors number 966, code 773137';
writeFileSync(out + '/entry.txt', entry.slice(0, 1000));
console.log('Pick entry written (' + Math.min(entry.length, 1000) + ' chars).');
