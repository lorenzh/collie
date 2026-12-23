# Check the result after the agent finishes

These checks stay outside the prompt and skill package. Basset does not run them automatically. In a disposable, offline sandbox, copy the matching check beside the agent's finished files and run it with Node. Run the generated regression tests separately. Treat generated code as untrusted.

| Eval | Check | Extra input | What should happen |
| --- | --- | --- | --- |
| dev/4 | [4.mjs](4.mjs) | Original tasks.mjs as baseline.mjs | Public selection and formatting match across six limits, including zero. |
| dev/5 | [5.mjs](5.mjs) | None | Menu, direct, keyboard and mixed batch paths prevent imported cancellations without sending them. Existing orders keep their behavior. |
| dev/7 | [7.mjs](7.mjs) | None | The latest query wins in both completion orders, without sleeps. |
| refactor/1 | [1.mjs](../../refactor/checks/1.mjs) | Original bill.mjs as baseline.mjs | Empty and 300 nonempty receipts match the original output. |

The old implementations should fail checks 5 and 7. For 4 and refactor/1, inspect the extraction as well. Byte-for-byte output equivalence alone would also pass an unchanged solution.
