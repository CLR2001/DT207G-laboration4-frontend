/**
 * @file Login handler
 * @module LoginHandler
 * @description Handles the logic for logging in and out.
 */

export function initLogin(): void {
  loggedInStatusOnLoad();
  toggleLogInFormContent(true);

  const logInUIButton = document.querySelector<HTMLButtonElement>('.log-in-ui-button');
  const registerUIButton = document.querySelector<HTMLButtonElement>('.register-ui-button');
  if(logInUIButton && registerUIButton) {

    logInUIButton.addEventListener('click', () => {
      toggleLogInFormContent(true);
      logInUIButton.dataset.active = 'true';
      registerUIButton.dataset.active = 'false';
    });

    registerUIButton.addEventListener('click', () => {
      toggleLogInFormContent(false);
      logInUIButton.dataset.active = 'false';
      registerUIButton.dataset.active = 'true';
    });
  }

}

async function loggedInStatusOnLoad(): Promise<void> {
  const token = localStorage.getItem('token');
  
  if (!token) {
    applyLoggedOutUI();
    return;
  }

  try {
    const response = await fetch('https://lab4.api.clr-server.com/authentication/verify', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if(response.ok) {
      applyLoggedInUI();
    }
  } catch (error) {
    console.log('Error', error);   
    applyLoggedOutUI();
  }
}

/**
 * @function applyLoggedInUI
 * @description Runs code to apply logged in UI to DOM.
 */
function applyLoggedInUI(): void {
  toggleLogOutButton();
  toggleLoggedInStatus(true);
  toggleLogInForm(true);
}

/**
 * @function applyLoggedOutUI
 * @description Runs code to apply logged out UI to DOM.
 */
function applyLoggedOutUI(): void {
  toggleLogOutButton();
  toggleLoggedInStatus(false);
  toggleLogInForm(false);
}

/**
 * @function toggleLogOutButton
 * @description Toggles log out button between visible and hidden.
 */
function toggleLogOutButton(): void {
  const button = document.querySelector<HTMLButtonElement>('.log-out-button');
  button?.classList.toggle('hidden');
}

/**
 * @function toggleLoggedInStatus
 * @description Changes content of logged in status box.
 * @param isLoggedIn - Whether the user is logged in or not.
 */
function toggleLoggedInStatus(isLoggedIn: boolean): void {
  const status = document.querySelector<HTMLSpanElement>('.logged-in-status');
  if(!status) return;
  status.textContent = isLoggedIn ? 'Ja' : 'Nej';
  status.classList.toggle('logged-in', isLoggedIn);
}

/**
 * @function toggleLogInForm
 * @description Toggles visibility of log in/register form.
 * @param isLoggedIn - Whether the user is logged in or not.
 */
function toggleLogInForm(isLoggedIn: boolean): void {
  const form = document.querySelector<HTMLElement>('.log-in-container');
  if(!form) return;
  form.classList.toggle('hidden', isLoggedIn);
}

/**
 * @function toggleLogInFormContent
 * @description Toggles visibility of log in/register button.
 * @param logIn - Whether the login or register UI is in use.
 */
function toggleLogInFormContent(logIn: boolean): void {
  const elements = document.querySelectorAll('.e-mail');
  const logInButton = document.querySelector<HTMLButtonElement>('.log-in-button');
  const registerButton = document.querySelector<HTMLButtonElement>('.register-button');
  elements.forEach(element => {
    element.classList.toggle('hidden', logIn);
  })
  logInButton?.classList.toggle('hidden', !logIn);
  registerButton?.classList.toggle('hidden', logIn);
}