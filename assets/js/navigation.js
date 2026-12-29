// The native disclosure keeps the original slide-out menu usable without JS.
const sidebar = document.querySelector('.sidebar');

if (sidebar) {
  const toggle = sidebar.querySelector('summary');
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sidebar.open) {
      sidebar.open = false;
      toggle.focus({ preventScroll: true });
    }
  });

  const closeOutside = (event) => {
    if (sidebar.open && !sidebar.contains(event.target)) sidebar.open = false;
  };
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
}
