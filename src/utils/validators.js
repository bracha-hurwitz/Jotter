const USERNAME_PATTERN = /^[A-Za-z0-9._-]+$/;
const PHONE_PATTERN = /^[0-9+\-() x.]{6,}$/;

function isBlank(value) {
  return value.trim() === "";
}

function onlyMessages(checks) {
  const errors = {};
  Object.entries(checks).forEach(([field, message]) => {
    if (message) errors[field] = message;
  });
  return errors;
}

export function validateLogin({ username, password }) {
  return onlyMessages({
    username: isBlank(username) ? "Enter your username" : "",
    password: password === "" ? "Enter your password" : "",
  });
}

export function validateRegister({ username, password, verifyPassword }) {
  let usernameError = "";
  if (isBlank(username)) usernameError = "Choose a username";
  else if (username.trim().length < 3) usernameError = "Use at least 3 characters";
  else if (!USERNAME_PATTERN.test(username.trim())) {
    usernameError = "Use only letters, numbers, dots, dashes and underscores";
  }

  let passwordError = "";
  if (password === "") passwordError = "Choose a password";
  else if (password.length < 4) passwordError = "Use at least 4 characters";

  let verifyError = "";
  if (verifyPassword === "") verifyError = "Type the password again";
  else if (verifyPassword !== password) verifyError = "The passwords don't match";

  return onlyMessages({ username: usernameError, password: passwordError, verifyPassword: verifyError });
}

export function validateDetails({ name, email, phone }) {
  let emailError = "";
  if (isBlank(email)) emailError = "Enter your email";
  else if (!/^\S+@\S+\.\S+$/.test(email.trim())) emailError = "Enter a valid email, like name@mail.com";

  return onlyMessages({
    name: isBlank(name) ? "Enter your full name" : "",
    email: emailError,
    phone: !isBlank(phone) && !PHONE_PATTERN.test(phone.trim()) ? "Use digits only (spaces, + and - are fine)" : "",
  });
}

export function validateTitle({ title }) {
  return onlyMessages({ title: isBlank(title) ? "Write a title first" : "" });
}

export function validatePost({ title, body }) {
  return onlyMessages({
    title: isBlank(title) ? "Give the post a title" : "",
    body: isBlank(body) ? "Write something in the post" : "",
  });
}

export function validateComment({ name, body }) {
  return onlyMessages({
    name: isBlank(name) ? "Add a short subject" : "",
    body: isBlank(body) ? "Write your comment" : "",
  });
}

export function validatePhoto({ title, url }) {
  let urlError = "";
  if (isBlank(url)) urlError = "Paste the image link";
  else if (!/^https?:\/\/\S+$/.test(url.trim())) urlError = "The link must start with http:// or https://";

  return onlyMessages({
    title: isBlank(title) ? "Give the photo a title" : "",
    url: urlError,
  });
}
