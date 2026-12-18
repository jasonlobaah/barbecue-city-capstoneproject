/* cscript.js - ONLY for contact.html. Loaded after script.js. */

/* ---------- FEATURE 3: Order form validation + summary (contact.html) ---------- */
const orderForm = document.getElementById('orderForm');

// Only run on contact.html, where the form exists
if (orderForm) {
  const summaryBox = document.getElementById('orderSummary');

  // The three fields that must not be empty. Each entry links an input to its
  // error paragraph and the message to show when it is blank.
  const requiredFields = [
    { input: document.getElementById('name'),    error: document.getElementById('nameError'),    message: 'Please enter your name.' },
    { input: document.getElementById('phone'),   error: document.getElementById('phoneError'),   message: 'Please enter your phone number.' },
    { input: document.getElementById('details'), error: document.getElementById('detailsError'), message: 'Please type what you would like to order.' }
  ];

  // Show an error: put text in the .error-msg and mark the field red via .invalid
  function showError(field) {
    field.error.textContent = field.message;
    field.input.parentElement.classList.add('invalid');   // parent is the .field div
    field.input.setAttribute('aria-invalid', 'true');
  }

  // Remove an error
  function clearError(field) {
    field.error.textContent = '';
    field.input.parentElement.classList.remove('invalid');
    field.input.removeAttribute('aria-invalid');
  }

  // Clear a field's error as soon as the user starts typing in it
  requiredFields.forEach(function (field) {
    field.input.addEventListener('input', function () { clearError(field); });
  });

  // The "submit" event fires when the button is clicked
  orderForm.addEventListener('submit', function (event) {
    // Stop the browser from reloading the page (there is no backend to send to)
    event.preventDefault();

    let allValid = true;
    let firstInvalid = null;

    requiredFields.forEach(function (field) {
      // trim() removes spaces, so "   " counts as empty
      if (field.input.value.trim() === '') {
        showError(field);
        allValid = false;
        if (!firstInvalid) { firstInvalid = field.input; }
      } else {
        clearError(field);
      }
    });

    if (!allValid) {
      summaryBox.hidden = true;   // hide any old summary
      firstInvalid.focus();       // move the cursor to the first problem
      return;                     // stop here: nothing to summarise yet
    }

    // Valid: copy the form values into the summary.
    // textContent (not innerHTML) treats what the user typed as plain text, which is safer.
    document.getElementById('sumName').textContent = requiredFields[0].input.value.trim();
    document.getElementById('sumPhone').textContent = requiredFields[1].input.value.trim();
    document.getElementById('sumType').textContent = document.getElementById('orderType').value;
    document.getElementById('sumDetails').textContent = requiredFields[2].input.value.trim();

    summaryBox.hidden = false;    // reveal the summary box
    summaryBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}