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

  const button = (parent, className, text, label, onClick) => {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.textContent = text;
    element.setAttribute('aria-label', label);
    element.addEventListener('click', onClick);
    parent.appendChild(element);
    return element;
  };

  const status = document.createElement('span');
  status.className = 'sr-only';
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
    gallery.prepend(controls);
  } else {
    gallery.appendChild(controls);
    button(controls, 'slideshow-nav', '‹', ja ? '前の図' : 'Previous figure', () => show(index - 1));
  }

  const choices = document.createElement('div');
  choices.className = named ? 'map-options' : 'slideshow-dots';
  controls.append(choices, status);
  slides.forEach((slide, i) => {
    const text = slide.dataset.option || '';
    const label = text || (ja ? `全${slides.length}枚のうち${i + 1}枚目を表示` : `Show figure ${i + 1} of ${slides.length}`);
    options.push(button(choices, named ? 'button' : 'slideshow-dot', text, label, () => show(i)));
  });

  if (!named) {
    button(controls, 'slideshow-nav', '›', ja ? '次の図' : 'Next figure', () => show(index + 1));
  }

  gallery.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const onImage = event.target.closest('.slideshow-slide');
    show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    if (onImage) slides[index].querySelector('a').focus({ preventScroll: true });
    else if (options.includes(event.target)) options[index].focus({ preventScroll: true });
  });
  show(0);
});
