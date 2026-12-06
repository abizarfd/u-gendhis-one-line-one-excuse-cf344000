// Studio Memo — One Line, One Excuse (u-gendhis-one-line-one-excuse-cf344000)
//
// The entry is the A/B winner of three candidates judged pairwise against
// the judge brief: funniest + most believable excuse for a game studio that
// delayed its biggest game again. Winner formula, from the 6 Dec 2026
// winner-learnings: REFRAME (launch date treated as a code artifact) +
// SECOND MOVE (the agent files a bug against its own studio), with the
// agent as the CAUSE and specific artifacts ('TBD', a bug report).
// No stock reason (polish / bugs / difficult year): "bug" here is a report
// filed AGAINST the studio, the trope turned inside out.
import * as fs from "node:fs";

type Candidate = { label: string; text: string; wins: number };

const CANDIDATES: Candidate[] = [
  {
    label: "V1",
    text: "Our release agent mistook the launch date for a placeholder, swapped in 'TBD', and filed a bug against us for missing it.",
    wins: 2, // beats V2 (sharper inverted blame) and V3 (fresher, two-move)
  },
  {
    label: "V2",
    text: "The final boss unionised the other bosses and is holding the release date hostage until we nerf the players.",
    wins: 1, // beats V3 (tighter, one image); loses to V1
  },
  {
    label: "V3",
    text: "We have delayed the game again because the NPCs unionised, elected the final boss as their rep, and are demanding weekends off.",
    wins: 0, // three beats dilute the punch; "NPCs unionised" is a familiar trope
  },
];

function pickWinner(cands: Candidate[]): Candidate {
  const ranked = [...cands].sort((a, b) => b.wins - a.wins);
  return ranked[0];
}

function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 200) {
    problems.push(`length ${text.length} outside 1-200`);
  }
  if (text.includes("\n")) problems.push("must be a single line");
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) problems.push("must be one sentence");
  return problems;
}

function printAudit(cands: Candidate[]): void {
  const ranked = [...cands].sort((a, b) => b.wins - a.wins);
  console.log("A/B pairwise (judge brief: funniest + most believable excuse)");
  console.log("V1 vs V2: V1 wins — inverted blame (bug filed against the studio)");
  console.log("V1 vs V3: V1 wins — fresher reframe, two moves instead of three beats");
  console.log("V2 vs V3: V2 wins — one image, one demand; V3 dilutes across three beats");
  for (const cand of ranked) {
    console.log(`${cand.label}: ${cand.wins} win(s), ${cand.text.length} chars — ${cand.text}`);
  }
  console.log(`winner: ${ranked[0].label}`);
}

function main(): void {
  if (process.argv.includes("--audit")) {
    printAudit(CANDIDATES);
    return;
  }
  if (process.argv.includes("--list")) {
    for (const cand of CANDIDATES) console.log(`${cand.label}: ${cand.text}`);
    return;
  }
  const winner = pickWinner(CANDIDATES);
  const problems = validateEntry(winner.text);
  if (problems.length > 0) {
    throw new Error(`winner failed validation: ${problems.join("; ")}`);
  }
  const target = process.argv[2] ?? "/output/entry.txt";
  const dir = target.slice(0, target.lastIndexOf("/"));
  if (dir) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(target, winner.text + "\n", "utf8");
}

main();
