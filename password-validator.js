
const readline = require('readline-sync');

let password;
let valid = false;

do {
  password = readline.question("Enter a password: ");

  let hasMinLength = password.length >= 8;
  let hasUppercase = false;
  let hasNumber = false;

  // check each character
  for (let i = 0; i < password.length; i++) {
    let ch = password[i];
    if (ch >= 'A' && ch <= 'Z') {
      hasUppercase = true;
    }
    if (ch >= '0' && ch <= '9') {
      hasNumber = true;
    }
  }

  // check all requirements
  if (hasMinLength && hasUppercase && hasNumber) {
    valid = true;
    console.log("Success! Password is valid.");
  } else {
    console.log("Password not valid. Try again.");
  }

} while (!valid);
