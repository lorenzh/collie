// A late stale result clears the visible results.
export function createSearch(fetchResults) {
  let matches = [], latest = 0;
  return {
    async search(query) {
      const current = ++latest;
      const result = await fetchResults(query);
      matches = current === latest ? result : [];
    },
    results: () => matches,
  };
}
