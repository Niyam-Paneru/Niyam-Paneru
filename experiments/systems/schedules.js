// Enumerate all tie orderings in the two-order example. Two deliveries
// precede a restart. The four timers fire together after the restart.
function permutations(items) {
  if (!items.length) return [[]];
  return items.flatMap((item,i) => permutations(items.filter((_,j) => i!==j))
    .map(tail => [item,...tail]));
}
export function schedules(keepKeys) {
  const paths = [];
  const orders = {A:7, B:11};
  for (const start of permutations(["A","B"])) {
    for (const timers of permutations(["ack A","ack B","retry A","retry B"])) {
      const queued = start.filter(id => timers.indexOf("retry "+id) < timers.indexOf("ack "+id));
      for (const retry of permutations(queued)) {
        for (const replies of permutations(queued)) {
          const accepted = new Set();
          const entries = [];
          function deliver(id) {
            if (!accepted.has(id)) entries.push(orders[id]);
            accepted.add(id);
          }
          start.forEach(deliver);
          if (!keepKeys) accepted.clear();
          retry.forEach(deliver);
          paths.push({start, timers, retry, replies, entries, total:entries.reduce((a,b)=>a+b,0)});
        }
      }
    }
  }
  return paths;
}
