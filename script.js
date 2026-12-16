document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copy);
    const status = document.getElementById('copy-status');
    const text = source.textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      copied = document.execCommand('copy');
      field.remove();
      button.focus({ preventScroll: true });
    }
    if (copied) {
      status.textContent = 'Texto exacto copiado al portapapeles.';
      const label = button.textContent;
      button.textContent = 'Copiado ✓';
      setTimeout(() => { button.textContent = label; status.textContent = ''; }, 3500);
    } else {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Seleccionado: mantén pulsado o usa Ctrl+C / ⌘C para copiar.';
    }
  });
});
