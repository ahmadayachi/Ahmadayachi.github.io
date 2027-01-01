// Opens a project window, and shows any screenshot bigger when it is clicked.
{
  const big = document.querySelector('.big');
  const bigImage = big.querySelector('img');
  const bigText = big.querySelector('p');
  let group = [], at = 0;

  const show = i => {
    at = (i + group.length) % group.length;
    const image = group[at].querySelector('img');
    bigImage.src = image.src;
    bigImage.alt = image.alt;
    bigText.textContent = image.alt;
  };

  document.addEventListener('click', e => {
    const open = e.target.closest('[data-open]');
    if (open) document.getElementById(open.dataset.open).showModal();

    const shot = e.target.closest('.shot');
    if (shot) {
      const box = shot.closest('.gallery, .props');
      group = box ? [...box.querySelectorAll('.shot')] : [shot];
      show(group.indexOf(shot));
      big.querySelectorAll('[data-step]').forEach(b => b.hidden = group.length < 2);
      big.showModal();
    }

    const step = e.target.closest('[data-step]');
    if (step) show(at + Number(step.dataset.step));

    // Close button, or a click outside the window or the picture
    if (e.target.closest('[data-close]') || e.target.matches('dialog')) e.target.closest('dialog').close();
  });

  big.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
}
