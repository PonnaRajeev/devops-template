import * as fs from 'node:fs';
import * as path from 'node:path';

const targetArg = process.argv[2];
const root = targetArg ? path.resolve(targetArg) : process.cwd();
process.chdir(root);

console.log('=================================================================');
console.log('  FRAMEWORK INTEGRITY & COVERAGE VALIDATION');
console.log(`  Root: ${root}`);
console.log('=================================================================');

let errors = 0;

function assertFile(relPath) {
  if (!fs.existsSync(relPath)) {
    console.error(`[FAIL] Missing required artifact: ${relPath}`);
    errors++;
  } else {
    console.log(`[PASS] Found: ${relPath}`);
  }
}

// 1. Mandatory Directories
const dirs = [
  '.github/context',
  '.github/agents',
  '.github/skills',
  '.github/instructions',
  '.github/prompts',
  '.github/commands',
  '.github/workflows',
  '.github/diagrams',
  '.github/plans',
  '.github/tasks',
  '.github/reviews',
  '.github/validation',
  '.github/deployment-options'
];
dirs.forEach(d => {
  if (!fs.existsSync(d) || !fs.statSync(d).isDirectory()) {
    console.error(`[FAIL] Missing required directory: ${d}`);
    errors++;
  }
});

// 2. Context Files & Deployment Options
[
  '.github/context/digital-twin.md',
  '.github/context/system-architecture.md',
  '.github/context/infrastructure-topology.md',
  '.github/context/runtime-architecture.md',
  '.github/context/deployment-architecture.md',
  '.github/context/security-architecture.md',
  '.github/context/data-flows.md',
  '.github/context/network-flows.md',
  '.github/context/service-dependencies.md',
  '.github/context/platform-architecture.md',
  '.github/deployment-options/deployment-options-matrix.md',
  '.github/deployment-options/target-environment-selection.md'
].forEach(assertFile);

// 3. Commands
[
  '.github/commands/plan.md',
  '.github/commands/tasks.md',
  '.github/commands/implement.md',
  '.github/commands/review.md',
  '.github/commands/devops-create.md'
].forEach(assertFile);

// 4. Skills
[
  '.github/skills/devops-create/SKILL.md',
  '.github/skills/plan/SKILL.md',
  '.github/skills/tasks/SKILL.md',
  '.github/skills/implement/SKILL.md',
  '.github/skills/review/SKILL.md'
].forEach(assertFile);

// 5. Prompts
[
  '.github/prompts/plan.prompt.md',
  '.github/prompts/tasks.prompt.md',
  '.github/prompts/implement.prompt.md',
  '.github/prompts/review.prompt.md',
  '.github/prompts/devops-create.prompt.md'
].forEach(assertFile);

// 6. Agents
[
  '.github/agents/devops-architect.agent.md',
  '.github/agents/platform-engineer.agent.md',
  '.github/agents/devsecops-engineer.agent.md',
  '.github/agents/sre-observability-engineer.agent.md',
  '.github/agents/release-orchestrator.agent.md'
].forEach(assertFile);

// 7. Instructions
[
  '.github/instructions/architecture.instructions.md',
  '.github/instructions/infrastructure.instructions.md',
  '.github/instructions/platform.instructions.md',
  '.github/instructions/runtime.instructions.md',
  '.github/instructions/deployment.instructions.md',
  '.github/instructions/security.instructions.md',
  '.github/instructions/observability.instructions.md',
  '.github/instructions/network.instructions.md',
  '.github/instructions/workflow-orchestration.instructions.md',
  '.github/instructions/digital-twin.instructions.md'
].forEach(assertFile);

// 8. Diagrams
[
  '.github/diagrams/system-architecture.mmd',
  '.github/diagrams/deployment-topology.mmd',
  '.github/diagrams/network-topology.mmd',
  '.github/diagrams/data-flows.mmd',
  '.github/diagrams/service-dependencies.mmd',
  '.github/diagrams/workflow-orchestration.mmd',
  '.github/diagrams/architecture-diagrams.md'
].forEach(assertFile);

// 9. Workflows, Plans, Tasks, Reviews, Validation
[
  '.github/workflows/devops-orchestration.yaml',
  '.github/workflows/architecture-validation.yaml',
  '.github/plans/baseline-deployment.plan.md',
  '.github/tasks/baseline-execution.tasks.md',
  '.github/reviews/baseline-readiness.review.md',
  '.github/validation/validation-report.md'
].forEach(assertFile);

// 10. Check for Placeholders and Digital Twin References
function walk(dir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['.git', 'node_modules', 'dist'].includes(e.name)) continue;
      walk(full, results);
    } else if (e.isFile() && (e.name.endsWith('.md') || e.name.endsWith('.yaml') || e.name.endsWith('.yml'))) {
      results.push(full);
    }
  }
  return results;
}

const files = walk('.github');
let placeholderViolations = 0;
let digitalTwinReferences = 0;

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.includes('Zero Placeholders') || line.includes('Never generate') || line.includes('placeholder tokens') || line.includes('zero placeholders')) continue;
    if (/\b(?:TODO|FIXME|XXX)\b/i.test(line) || /<INSERT_[^>]+>/i.test(line) || /<REPLACE_ME>/i.test(line)) {
      console.warn(`[WARN] Placeholder found in ${f}: ${line.trim()}`);
      placeholderViolations++;
    }
  }
  if (content.includes('digital-twin') || content.includes('Architecture Digital Twin') || content.includes('.github/context/')) {
    digitalTwinReferences++;
  }
});

console.log('-----------------------------------------------------------------');
console.log(`Checked ${files.length} framework files.`);
console.log(`Placeholder violations: ${placeholderViolations}`);
console.log(`Digital Twin grounded files: ${digitalTwinReferences} / ${files.length}`);
console.log(`Total Errors: ${errors}`);
console.log('-----------------------------------------------------------------');

if (errors > 0 || placeholderViolations > 0) {
  console.error('[FAILED] Validation check failed.');
  process.exit(1);
} else {
  console.log('[PASSED] 100% Framework validation successful.');
}
