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
  - `missions`: Read and manage missions (multi-task initiatives) in VantagePeers.
  - `mandates`: Read and handle mandates (a spending or authority grant given to an agent) in VantagePeers.
  - `profiles`: Read an agent's profile, its diary and its briefing notes in VantagePeers, and update the profile when asked.
  - `recurring-tasks`: List, create, pause, resume and delete recurring tasks (tasks that repeat on a schedule) in VantagePeers.
  - `fix-patterns`: Search the team's fix patterns (known problems and the fixes that worked) in VantagePeers, and record a new one when asked.
- Slash commands, one per capability: type `/vantage-peers:<capability>` followed by what you want
  (for example `/vantage-peers:memory we keep the Thursday meeting`).

## ChatGPT

The same skills and the same connector are packaged for ChatGPT beside the Claude files, in
`plugins/vantage-peers/`: `plugin.json` and `mcp.json` (the Agent Plugins format that
[OpenAI documents](https://developers.openai.com/plugins/build/plugins)). The skills live
once, in `plugins/vantage-peers/skills/`; both manifests read that folder.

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
