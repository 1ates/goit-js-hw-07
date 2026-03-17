const loginForm = document.querySelector('.login-form');
loginForm.addEventListener('submit', handleSubmit);

const buttonText = document.querySelector('button');
buttonText.innerHTML = 'Log in';

const loginData = {};

function handleSubmit(e) {
  e.preventDefault();
  const email = e.target.elements.email.value.trim();
  const password = e.target.elements.password.value.trim();

  if (email === '' || password === '') {
    alert('All form fields must be filled in');
    // console.log('All form fields must be filled in');
  } else if (!email.includes('.') || !email.includes('@')) {
    alert('Please enter a valid email address.');
  } else {
    loginData.email = email;
    loginData.password = password;
    console.log(loginData);
    e.currentTarget.reset();
  }
}
