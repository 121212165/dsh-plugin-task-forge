// @deepseek-ai/dsh-llm 0.2.2-rc.1 declares index.d.ts in package.json but
// omits it from the published tarball. Keep the one API task-forge calls typed
// until the upstream package ships its declarations.
declare module '@deepseek-ai/dsh-llm' {
  export interface UserMessageInput {
    content: Array<{ type: 'text'; text: string }>;
    source: { kind: string; form: string; summary: string };
  }

  // The runtime factory returns the branded message consumed by agent.followup.
  export function createUserMessage(input: UserMessageInput): any;
}
