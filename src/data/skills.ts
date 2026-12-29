import type { OrbState } from 'thinking-orbs';

export interface SkillGroup {
  id: string;
  filter: string;
  title: string;
  orb: OrbState;
  skills: { name: string; does: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'route',
    filter: 'Route',
    title: 'Route and configure',
    orb: 'connecting',
    skills: [
      { name: 'cstack-mode', does: 'Entry point: classifies, routes, applies principles' },
      { name: 'setup-cstack', does: 'Configure models per role' },
    ],
  },
  {
    id: 'understand',
    filter: 'Understand',
    title: 'Understand before touching',
    orb: 'searching',
    skills: [
      { name: 'why', does: 'Read-only investigation, with evidence' },
      { name: 'how', does: 'Trace a flow end to end, evidence cited' },
      { name: 'teach', does: 'Teach a concept until it sticks' },
      { name: 'what-did-i-get-done', does: 'Period summary from evidence, by outcome' },
    ],
  },
  {
    id: 'build',
    filter: 'Build',
    title: 'Design and build',
    orb: 'weaving',
    skills: [
      { name: 'architect', does: 'Design before coding, approval before implementing' },
      { name: 'arena', does: 'Parallel candidates, judged, best parts grafted' },
      { name: 'feature', does: 'Build end to end in verifiable slices' },
      { name: 'bug-fix', does: 'Reproduce, root-cause, smallest verified fix' },
      { name: 'refactoring', does: 'Restructure with behavior pinned by tests' },
      { name: 'tdd', does: 'Red-green-refactor where it pays' },
      { name: 'figure-it-out', does: 'Auditable playbook when none fits' },
    ],
  },
  {
    id: 'quality',
    filter: 'Quality',
    title: 'Quality and risk',
    orb: 'solving',
    skills: [
      { name: 'blast-radius', does: 'What a change can break beyond the diff' },
      { name: 'interrogate', does: 'Adversarial review, premise first' },
      { name: 'unslop', does: 'Shrink and simplify a diff without changing behavior' },
      { name: 'fix-merge-conflicts', does: 'Resolve conflicts by intent, prove with tests' },
      { name: 'typescript-best-practices', does: 'The TS rules actually enforced' },
    ],
  },
  {
    id: 'ship',
    filter: 'Ship',
    title: 'Ship and PR cycle',
    orb: 'working',
    skills: [
      { name: 'shipping', does: 'Land, deploy, verify in production' },
      { name: 'babysit', does: 'Drive an open PR to mergeable' },
      { name: 'fix-ci', does: 'Fix failing checks from the logs, reproduced locally' },
      { name: 'get-pr-comments', does: 'Review comments grouped by action' },
      { name: 'make-pr-easy-to-review', does: 'Clean history, reviewer guidance' },
      { name: 'document-delivery', does: 'Short PR description and full Jira documentation' },
    ],
  },
  {
    id: 'refine',
    filter: 'Refine',
    title: 'Refine the system itself',
    orb: 'shaping',
    skills: [
      { name: 'reflect', does: 'Mine the session, route lessons to their owner' },
      { name: 'no-prose', does: 'Encode rules in checks, delete dead prose' },
      { name: 'technical-writing', does: 'Docs and READMEs that get read' },
    ],
  },
];
