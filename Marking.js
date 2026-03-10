const slots = document.querySelectorAll('.time-slot');

slots.forEach(slot => {
  slot.addEventListener('click', () => {
    slot.classList.toggle('completed');
  });

  slots.forEach(slot => {
  const time = slot.dataset.time;
  if (localStorage.getItem(time) === 'done') {
    slot.classList.add('completed');
  }

  slot.addEventListener('click', () => {
    slot.classList.toggle('completed');
    if (slot.classList.contains('completed')) {
      localStorage.setItem(time, 'done');
    } else {
      localStorage.removeItem(time);
    }
  });
});

});