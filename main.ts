import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words of a phone battery at 1%, spoken to its owner
// before the screen goes black. Exactly one line, nothing else.
const LINE = "I died loading your ex's story. Worth every percent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644); // readable by any user, whatever the umask is
process.stdout.write(LINE + "\n");
