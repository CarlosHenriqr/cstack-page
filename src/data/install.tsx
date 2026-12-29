import type { ReactNode } from 'react';

export interface InstallHost {
  name: string;
  steps: { id: string; text: ReactNode; command: string; copyLabel: string }[];
}

export const installHosts: InstallHost[] = [
  {
    name: 'Codex',
    steps: [
      {
        id: 'codex-marketplace',
        text: '1. Add the marketplace',
        command: 'codex plugin marketplace add CarlosHenriqr/my-skills',
        copyLabel: 'Copy the Codex marketplace command',
      },
      {
        id: 'codex-plugin',
        text: '2. Add the plugin',
        command: 'codex plugin add cstack@carloshenriqr',
        copyLabel: 'Copy the Codex plugin command',
      },
      {
        id: 'codex-setup',
        text: <>3. Open a new session, trust the hook once via <code>/hooks</code>, then run setup</>,
        command: '$cstack:setup-cstack',
        copyLabel: 'Copy the Codex setup command',
      },
    ],
  },
  {
    name: 'Claude Code',
    steps: [
      {
        id: 'claude-marketplace',
        text: '1. Add the marketplace',
        command: '/plugin marketplace add CarlosHenriqr/my-skills',
        copyLabel: 'Copy the Claude Code marketplace command',
      },
      {
        id: 'claude-plugin',
        text: '2. Install the plugin',
        command: '/plugin install cstack@carloshenriqr',
        copyLabel: 'Copy the Claude Code plugin command',
      },
      {
        id: 'claude-setup',
        text: '3. Open a new session, then run setup',
        command: '/cstack:setup-cstack',
        copyLabel: 'Copy the Claude Code setup command',
      },
    ],
  },
];
