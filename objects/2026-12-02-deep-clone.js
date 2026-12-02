// Deep clone sin referencias compartidas
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, deepClone(v)]));
}
const a = { x: 1, y: { z: [2, 3] } };
const b = deepClone(a);
b.y.z.push(99);
console.log(a.y.z); // [2, 3] - sin mutacion
