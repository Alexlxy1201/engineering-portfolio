[← Case index](../README.md) &nbsp; / &nbsp; [Interactive replay ↗](https://alexlxy1201.github.io/engineering-portfolio/runtime.html#demo)

# 05 · Minimal Agent Runtime

**What happens to a second tool call after timeout?** &nbsp; · &nbsp; Python · SQLite

A model can request multiple actions at once. If the first action uses up the time budget, the next one should stay untouched. The conversation still needs a result for every announced call.

## My contribution

- I implemented tool registration, argument validation and multi-step execution with separate context for each session. I added deadline checks around model responses, retries and tool dispatch.
- I paired skipped calls with explicit timeout results and checked that the same session could continue without replaying the first write.

[Public runtime commit](https://github.com/Alexlxy1201/minimal-agent-runtime/commit/7eb56f35350cee47aa95cf01d22f78320fcaac37)

## Architecture

![Minimal Agent Runtime](../assets/runtime.svg)

The runtime checks a deadline before dispatching each tool. Executed calls write to session storage. Skipped calls receive timeout results so the next turn has a complete history.

## Recorded run

The runtime and SQLite store executed locally. A scripted provider and a simulated clock made the timeout repeatable. Already-running synchronous calls can still finish.

| Step | Observed behavior | Readout |
|---|---|---|
| 1. Request two writes | The scripted model asks to add tasks A and B in one batch. The run has a 10-second budget. | Budget **10 s** · Requested **2** · Saved **0** |
| 2. Finish A | The first write completes. The test clock now reads 11 seconds, beyond the deadline. | Test clock **11 s** · Saved **1** · Remaining **1** |
| 3. Skip B | The runtime records a timeout for B. SQLite contains only A. | Saved **A** · Skipped **B** · Run **RUN_TIMEOUT** |
| 4. Continue the session | The next turn sees a result for each call and completes. Only one task exists. | Tool results **2** · Saved **1** · Next turn **Complete** |

[Sanitized run data · JSON](../traces/runtime.json)
