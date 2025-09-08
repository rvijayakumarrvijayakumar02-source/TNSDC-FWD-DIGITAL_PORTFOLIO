// Open modal when project is clicked

document.querySelectorAll('.proj').forEach(p => {

  p.addEventListener('click', () => {

    document.getElementById('mTitle').innerText = p.dataset.title;

    document.getElementById('mDesc').innerText = p.dataset.desc;

    document.getElementById('mLink').href = p.dataset.links;

    document.getElementById('modal').classList.add('open');

  });

});

// Close modal

document.getElementById('closeModal').addEventListener('click', () => {

  document.getElementById('modal').classList.remove('open');

});

// Close modal when clicking outside

document.getElementById('modal').addEventListener('click', (e) => {

  if (e.target.id === 'modal') {

    document.getElementById('closeModal').click();

  }

});