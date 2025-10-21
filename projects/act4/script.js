// Get the button and info div
const btn = document.getElementById('btn-aboutme');
const info = document.getElementById('info');

// Add click event listener to the button
btn.addEventListener('click', function() {
  // Toggle between hide and show classes
  if (info.classList.contains('hide')) {
    info.classList.remove('hide');
    info.classList.add('show');
    btn.textContent = 'HIDE INFO';
  } else {
    info.classList.remove('show');
    info.classList.add('hide');
    btn.textContent = 'TUPLOK ME';
  }
});
