export function validateBlueprint(bp) {
  const issues = [];
  if (!bp?.pages?.length) issues.push("No pages found");
  if (!bp?.nodes || typeof bp.nodes !== "object") issues.push("No nodes map found");
  const root = bp?.pages?.[0]?.rootNodeId;
  if (!root || !bp.nodes[root]) issues.push("Root node missing");

  // cycle check
  const seen = new Set();
  const stack = new Set();
  const walk = (id) => {
    if (stack.has(id)) {
      issues.push(`Cycle detected at node ${id}`);
      return;
    }
    if (seen.has(id)) return;
    seen.add(id);
    stack.add(id);
    const n = bp.nodes[id];
    (n?.children || []).forEach((c) => {
      if (!bp.nodes[c]) issues.push(`Missing child node ${c} referenced by ${id}`);
      else walk(c);
    });
    stack.delete(id);
  };
  if (root && bp.nodes[root]) walk(root);

  // flows
  (bp.flows || []).forEach((f) => {
    if (!bp.nodes[f.nodeId]) issues.push(`Flow ${f.id} references missing node ${f.nodeId}`);
    if (!f.trigger?.type) issues.push(`Flow ${f.id} missing trigger type`);
    if (!Array.isArray(f.steps)) issues.push(`Flow ${f.id} steps must be array`);
  });

  return { ok: issues.length === 0, issues };
}
