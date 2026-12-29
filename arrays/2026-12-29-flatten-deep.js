// Aplanar array anidado a cualquier profundidad
function flattenDeep(arr) {
  return arr.reduce((acc, val) =>
    Array.isArray(val) ? acc.concat(flattenDeep(val)) : acc.concat(val), []);
}
console.log(flattenDeep([1,[2,[3,[4]],5]])); // [1,2,3,4,5]
