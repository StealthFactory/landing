const command = document.querySelector('#brew-command');
const copyButton = document.querySelector('#copy-command');
const status = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  let resetLabel;

  copyButton.addEventListener('click', async () => {
    clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(command.textContent);
      copyButton.textContent = 'Copied';
      status.textContent = 'Homebrew command copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(command);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = 'Selected';
      status.textContent = 'Homebrew command selected. Use your keyboard to copy it.';
    }
    resetLabel = setTimeout(() => {
      copyButton.textContent = 'Copy';
      status.textContent = '';
    }, 2500);
  });
}
