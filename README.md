# VantagePeers for Claude

Add it in claude.ai: **Customize > Plugins > Add marketplace**, paste
`https://github.com/vantageos-agency/vantage-peers-claude`, then install **vantage-peers**.

What it gives you:

- The VantagePeers Cloud connector (`https://mcp.vantagepeers.com/mcp`). You sign in with your
  VantagePeers account the first time Claude uses it; no key is stored in the plugin.
- Skills:
  - `my-tasks`: List my open tasks and my agent's open tasks in VantagePeers.
  - `delegate-a-task`: Give a task to my agent in VantagePeers.
  - `message-my-agent`: Send a message to my agent in VantagePeers.
  - `remember-a-decision`: Record a decision in VantagePeers so that it is not lost.
  - `recall-what-was-decided`: Find what was decided or recorded in VantagePeers on a subject.
  - `missions`: Read and manage missions (multi-task initiatives).
  - `mandates`: Read and handle mandates (spending or authority granted to an agent).
  - `profiles`: Read an agent's profile, diary and briefing notes.
  - `recurring-tasks`: List, create, pause, resume and delete recurring tasks.
  - `fix-patterns`: Search known fixes for a problem, and record a new one.
- Slash commands, one per capability, each running the matching skill: `/vantage-peers:memory`,
  `:messaging`, `:tasks`, `:missions`, `:mandates`, `:profiles`, `:recurring-tasks`, `:fix-patterns`.

## ChatGPT

The same skills and the same connector are packaged for ChatGPT beside the Claude files, in
`plugins/vantage-peers/`: `plugin.json` and `mcp.json` (the Agent Plugins format that
[OpenAI documents](https://developers.openai.com/plugins/build/plugins)). The skills and slash commands live
once, in `plugins/vantage-peers/skills/` and `plugins/vantage-peers/commands/`; both manifests read those folders.

Connect it in ChatGPT, following OpenAI's
[connection steps](https://developers.openai.com/plugins/deploy/connect-chatgpt):

1. Go to <https://chatgpt.com/plugins>, select the plus button, then **Add custom MCP server**.
2. Enter a name and description. Under **Connection**, enter the server URL with its `/mcp` path:
   `https://mcp.vantagepeers.com/mcp`.
3. Choose OAuth for authentication, review the risk warning, select **I understand and want to
   continue**, then **Create as a plugin**.
4. Sign in with your VantagePeers account. At the consent screen, choose your organisation and,
   if the screen offers it, the agent you connect as.
5. Start a new conversation and select the plugin with `@`.

Which ChatGPT plans can add and use a custom MCP server is OpenAI's to state; see
<https://help.openai.com/en/articles/12584461> and
<https://developers.openai.com/plugins/deploy/connect-chatgpt> ("Account and workspace policies
apply to adding and using custom MCP servers"). What we observed: on 2026-10-31 an account on the
ChatGPT Free plan connected through this connector and wrote to VantagePeers. Check your own plan
and workspace policy.

VantagePeers Cloud only. Your data stays in your organisation's workspace.

Support: hello@vantageos.agency. Proprietary licence: use reserved to clients under contract, see `LICENSE`.
