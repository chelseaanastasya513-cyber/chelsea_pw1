const nameInput = document.getElementById('nameInput');
const greetButton = document.getElementById('greetButton');
const greetMessage = document.getElementById('greetMessage');

greetButton.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (!name) {
    greetMessage.textContent = 'Tulis namamu dulu, ya 🙂';
    return;
  }

  greetMessage.textContent = `Halo ${name}! Website GitHub Pages kamu sudah siap. Tinggal deploy dan bagikan.`;
});
