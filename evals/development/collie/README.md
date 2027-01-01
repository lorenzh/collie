# Testing the Collie Stack entry points

Run each prompt from this folder and ../collie-help in a fresh session. Copy only its listed inputs into a disposable project. Provide a catalog of names and descriptions from development, product and ship, plus the corresponding skill files on demand. Keep expected outputs hidden. Ask the agent to choose the closest skill and record the skills read and checks run separately from its answer. Keep external actions simulated.

Only `fix` and `implement` should change code. Check the basket total for `fix`. In `draft`, a direct route to issue is valid. Repeat with collie explicitly loaded to check the handoff. For help prompts expect collie-help and an example the user can send. Distinguish a choice from this catalog from native client activation.

## Design or implementation

Run these [cases](evals.json) with Collie loaded in separate empty projects. Use the client log to check the first task specialist separately from prose access and the result. Mark the route unknown if the log cannot establish it.

| Case | Expected route | Check |
|---|---|---|
| `greenfield` | Direct to `collie-architect` without `collie-dev` | The design identifies who owns replies and traces how a change from yes to no reduces only the affected practice's count. |
| `feasibility` | Collie answers directly | The answer explains when an ordered list is enough. |
| `implement` | Start with `collie-dev` | Confirm a test ran and [check the counts](checks/headcount.mjs) for repeats, replacements and other practices. |

For both read-only cases, compare the whole project before and after, including untracked files. Inspect write events for temporary edits. The path assertions alone miss other filenames and reverted writes.

Run `greenfield` in [discovery](../../discovery.json) separately to check selection without injecting Collie. The [earlier design trial](../../github/collie-land/README.md) reviewed an existing proposal. Both clients caught the flaw even when architect access was unknown. The three headcount cases and the new discovery prompt have not run live.

## Prose

For choice, short and expert, explicitly start collie with the installed Collie Stack. Check that the session reads prose without being asked. Score the decision, diagnosis and requested format separately. The one-line Python suggestion assumes objects with price and quantity attributes.

Use the [client activation checks](clients.md) to test selection without giving the model a catalog or naming a skill file.
