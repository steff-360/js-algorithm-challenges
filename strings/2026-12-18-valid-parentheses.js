// Validar que los parentesis esten correctamente cerrados
function isValid(s) {
  const map = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (stack.pop() !== map[ch]) return false;
  }
  return stack.length === 0;
}
console.log(isValid('()[]{}')); // true
console.log(isValid('([)]'));   // false
