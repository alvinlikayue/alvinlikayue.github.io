// Unenhanced galleries are ordinary lists of linked figures.
document.querySelectorAll('[data-slideshow]').forEach((gallery) => {
  const slides = Array.from(gallery.querySelectorAll('.slideshow-slide'));
  if (slides.length < 2) return;

  const ja = document.documentElement.lang === 'ja';
  const named = slides.every((slide) => slide.dataset.option);
  let index = 0;
  gallery.setAttribute('role', 'group');
  gallery.setAttribute('aria-label', gallery.dataset.label);
  const controls = document.createElement('div');
  controls.className = 'slideshow-controls';

  const button = (text, label, onClick) => {
    const element = document.createElement('button');
    element.type = 'button';
    element.textContent = text;
    element.setAttribute('aria-label', label);
    element.addEventListener('click', onClick);
    controls.appendChild(element);
    return element;
  };

  const status = document.createElement('span');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  const options = [];
  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    options.forEach((option, i) => option.setAttribute('aria-pressed', String(i === index)));
    status.textContent = named
      ? slides[index].querySelector('figcaption').textContent
      : `${index + 1} / ${slides.length}`;
  }

  if (named) {
    slides.forEach((slide, i) => {
      const label = slide.dataset.option;
      options.push(button(label, label, () => show(i)));
    });
    status.className = 'sr-only';
    controls.appendChild(status);
    gallery.prepend(controls);
  } else {
    button('←', ja ? '前の図' : 'Previous figure', () => show(index - 1));
    controls.appendChild(status);
    button('→', ja ? '次の図' : 'Next figure', () => show(index + 1));
    gallery.appendChild(controls);
  }

  gallery.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const onImage = event.target.closest('.slideshow-slide');
    show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    if (onImage) slides[index].querySelector('a').focus({ preventScroll: true });
    else if (named) options[index].focus({ preventScroll: true });
  });
  show(0);
});
