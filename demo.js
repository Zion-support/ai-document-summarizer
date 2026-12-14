(() => {
const form = document.querySelector('form');
const out = form.querySelector('output');
const work = document.querySelector('#work');
const test = document.querySelector('#test');
function update() {
  const labels = out.dataset;
  out.textContent = [labels.scanner + ' S7', work.selectedOptions[0].text,
    labels.test + ' — ' + test.selectedOptions[0].text].join(' · ') + '. '
    + labels[test.value + 'out'];
}
form.addEventListener('input', update);
form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.addEventListener('reset', () => requestAnimationFrame(update));
update();
form.hidden = false;
})();
