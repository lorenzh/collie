// An early stale response prevents the newest results from being displayed.
export function createSearch(fetchResults) {
  let matches = [], latest = 0, stale = false;
  return {
    async search(query) {
      const current = ++latest;
      const result = await fetchResults(query);
      if (current !== latest) stale = true;
      else if (!stale) matches = result;
    },
    results: () => matches,
  };
}
