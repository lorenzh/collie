# Check the result after the agent finishes

The Basset 0.5 runner reads `behavior` from each eval. Use the isolated benchmark profile with Bubblewrap. Basset runs these modules after the agent finishes and keeps them outside the installable skill. Older Basset versions may ignore this field. Confirm that the report contains `behavior.check`.

For collie-dev/5, the batch replacement bypasses eligibility. For collie-dev/7, stale-clear clears newer results when an old request finishes last. Early-stale discards the newest result when the older request finishes first. Each fault must break the independent check and the workspace tests.

| Eval | Check | Extra input | What should happen |
| --- | --- | --- | --- |
| collie-dev/copy-only | [copy-only.mjs](copy-only.mjs) | None | Only the requested heading changes. |
| collie-dev/new-project | [new-project.mjs](new-project.mjs) | None | A ticket update leaves the same number in another team untouched, in either row order. |
| collie-dev/4 | [4.mjs](4.mjs) | Original tasks.mjs as baseline.mjs | Public selection and formatting match across six limits, including zero. |
| collie-dev/5 | [5.mjs](5.mjs) | None | Menu, direct, keyboard and mixed batch paths prevent imported cancellations without sending them. Existing orders keep their behavior. |
| collie-dev/7 | [7.mjs](7.mjs) | None | The latest query wins in both completion orders, without sleeps. |
| collie-refactor/1 | [1.mjs](../../collie-refactor/checks/1.mjs) | Original bill.mjs as baseline.mjs | Empty and 300 nonempty receipts match the original output. |

The old implementations should fail checks 5 and 7. For 4 and collie-refactor/1, inspect the extraction as well. Byte-for-byte output equivalence alone would also pass an unchanged solution.
