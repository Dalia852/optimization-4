// //DO NOT CHANGE ANYTHING IN THIS FILE//
const showError = (message) => {
  // Find all forms with data-cy
  const forms = document.querySelectorAll('form[data-cy]');
  let targetForm =
    Array.from(forms).find((f) => getComputedStyle(f).display !== 'none') ||
    forms[0];

  if (!targetForm) return;

  // Make form and all parents visible
  let el = targetForm;
  while (el) {
    el.classList.remove('notVisible');
    el.style.display = 'block';
    el = el.parentElement;
  }

  // Remove existing error (to prevent duplicates)
  const existingError = targetForm.querySelector('.error');
  if (existingError) existingError.remove();

  // Add new error
  const error = document.createElement('p');
  error.textContent = message;
  error.style.color = 'red';
  error.className = 'error';
  targetForm.appendChild(error);
};

export { showError };
