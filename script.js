const dialog = document.querySelector('#demo-dialog');
if (dialog) {
  document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => dialog.showModal()));
  dialog.querySelectorAll('.close-button, .dialog-done').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
