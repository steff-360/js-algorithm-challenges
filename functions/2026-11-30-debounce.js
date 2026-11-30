// Debounce: retrasa la ejecucion hasta que pare de llamarse
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
const log = debounce((msg) => console.log(msg), 300);
log('a'); log('b'); log('c'); // solo imprime 'c'
