# Client, servers and tools in this setup

MCP (Model Context Protocol) is a standard way for an AI assistant to use other systems. It has three parts.

**The client** is the program that connects to the servers and calls their tools. Here it is Claude Code, running in VS Code. It reads the list of servers from `.mcp.json`. When a request needs outside information or an action, Claude chooses a tool, the client sends the call, and the result comes back into the conversation.

**A server** offers a set of tools for one system. Three servers were set up for this project:

| Server | Where it runs | What it is for |
|---|---|---|
| `spurquality-mcp` | Remote, over HTTP | Reads and changes data in SpurQuality, such as projects, epics, stories, test cases and executions |
| `spurquality-qa-agents` | Remote, over HTTP | Helps with QA work, such as saving a project profile, answering questions from documents, and generating and reviewing test cases |
| `playwright` | On this laptop, started with `npx` | Controls a real browser: opens pages, clicks, types and reads what is shown |

The two SpurQuality servers need a key, which tells them who is calling and which project to use. The key is in `.mcp.json`, so Git ignores that file.

**A tool** is one action that a server offers, with a name, defined inputs and a result. Examples used on Day 1:

- `list_all_projects` on `spurquality-mcp` returned the project DemoBlaze-07-HE.
- `qa_setup` on `spurquality-qa-agents` saved the framework's language, folders and commands.
- `browser_navigate` on `playwright` opened the Demoblaze home page.

**How they work together:** for "list down projects from SpurQuality", Claude Code (the client) called `list_all_projects` (the tool) on `spurquality-mcp` (the server), and showed the result as a table.

One lesson from the setup: a server can be connected while its tools are missing, and a newly added server appears only after the VS Code window is reloaded. Checking `/mcp` first saves time.
