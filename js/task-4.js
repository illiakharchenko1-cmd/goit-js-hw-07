const form = document.querySelector('.login-form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const data = {};

  for (const [key, value] of formData.entries()) {
    data[key] = value.trim();
  }

  if (data.email === '' || data.password === '') {
    alert('All form fields must be filled in');
    return;
  }

  console.log(data);
  event.currentTarget.reset();
});
