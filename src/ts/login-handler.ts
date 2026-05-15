/**
 * @file Login handler
 * @module LoginHandler
 * @description Handles the logic for logging in and out.
 */

import { ApiError } from "./interfaces/api-error.interface";

export function initLogin(): void {
  loggedInStatusOnLoad();
  toggleLogInFormContent(true);
  applyButtonLogic();
  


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

    if (response.ok) {
      applyLoggedInUI();
    }
  } catch (error) {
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
  if (!status) return;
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
  if (!form) return;
  form.classList.toggle('hidden', isLoggedIn);
}

/**
 * @function toggleLogInFormContent
 * @description Toggles visibility of log in/register button.
 * @param logIn - Whether the login or register UI is in use.
 */
function toggleLogInFormContent(logIn: boolean): void {
  const label = document.querySelector<HTMLLabelElement>('#username-label');
  const elements = document.querySelectorAll('.e-mail');
  const logInButton = document.querySelector<HTMLButtonElement>('.log-in-button');
  const registerButton = document.querySelector<HTMLButtonElement>('.register-button');

  if (label) {
    if (logIn) {
      label.textContent = 'Användarnamn eller e-post';
    } else {
      label.textContent = 'Användarnamn';
    }
  }
  elements.forEach(element => {
    element.classList.toggle('hidden', logIn);
  })
  logInButton?.classList.toggle('hidden', !logIn);
  registerButton?.classList.toggle('hidden', logIn);

  const messageList = document.querySelector<HTMLUListElement>('.message-list');
    messageList?.replaceChildren();
}

function applyButtonLogic(): void {
  const logInUIButton = document.querySelector<HTMLButtonElement>('.log-in-ui-button');
  const registerUIButton = document.querySelector<HTMLButtonElement>('.register-ui-button');
  if (logInUIButton && registerUIButton) {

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

  const logInButton = document.querySelector<HTMLButtonElement>('.log-in-button');
  logInButton?.addEventListener('click', (event) => {
    event.preventDefault();
    logIn();
  });

  const registerButton = document.querySelector<HTMLButtonElement>('.register-button');
  registerButton?.addEventListener('click', (event) => {
    event.preventDefault();
    register();
  });

  const passwordButton = document.querySelector<HTMLButtonElement>('.password-button');
  passwordButton?.addEventListener('click', (event) => {
    event.preventDefault();
    
  });

  const clearButton = document.querySelector<HTMLButtonElement>('.clear-button');
  clearButton?.addEventListener('click', (event) => {
    event.preventDefault();

    const form = document.querySelector<HTMLFormElement>('.log-in-form-content');
    form?.reset();

    const messageList = document.querySelector<HTMLUListElement>('.message-list');
    messageList?.replaceChildren();
  });
}

async function logIn(): Promise<void> {
  const usernameInput = document.querySelector<HTMLInputElement>('#username')?.value;
  const passwordInput = document.querySelector<HTMLInputElement>('#password')?.value;

  // Input validation
  const messageArray: Array<string> = [];
  isInputEmpty(usernameInput as string, 'Användarnamn/e-post får inte vara tomt', messageArray);
  isInputEmpty(passwordInput as string, 'Lösenord får inte vara tomt', messageArray);

  if (messageArray.length > 0) {
    const messageList = document.querySelector<HTMLUListElement>('.message-list');
    messageList?.replaceChildren();
    messageArray.forEach(message => {
      const li = document.createElement('li');
      li.textContent = message;
      messageList?.append(li);
    });
    return;
  }

  try {     
    const response = await fetch('https://lab4.api.clr-server.com/authentication/login', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify({
        'username': usernameInput,
        'password': passwordInput
      })
    });

    if (!response.ok) {
      throw new Error('Misslyckad inloggning');
    }

    const data = await response.json();
    localStorage.setItem('token', data.token);
    console.log(data.message);

  } catch (error) {
    const messageList = document.querySelector<HTMLUListElement>('.message-list');
    messageList?.replaceChildren();
    const message = createDomElement('li', 'Användarnamn/e-post eller lösenord var felaktigt');
    messageList?.append(message);
  }
    
}

async function register(): Promise<void> {
  const usernameInput = document.querySelector<HTMLInputElement>('#username')?.value;
  const emailInput = document.querySelector<HTMLInputElement>('#e-mail')?.value;
  const passwordInput = document.querySelector<HTMLInputElement>('#password')?.value;
  const messageList = document.querySelector<HTMLUListElement>('.message-list');
  messageList?.replaceChildren();

  /* ---------------------------- Input validation ---------------------------- */
  const messageArray: Array<string> = [];
  isInputEmpty(usernameInput as string, 'Användarnamn får inte vara tomt', messageArray);
  isInputEmpty(emailInput as string, 'E-post får inte vara tomt', messageArray);
  if (emailInput && !emailInput.includes('@')) {
    messageArray.push('Vänligen skriv in en giltlig e-post')
  }
  isInputEmpty(passwordInput as string, 'Lösenord får inte vara tomt', messageArray);
  if(passwordInput?.trim() !== '' && passwordInput?.length as number < 8) {
    messageArray.push('Lösenord måste vara minst åtta tecken')
  }

  if (messageArray.length > 0) {
    messageList?.replaceChildren();
    messageArray.forEach(message => {
      const li = document.createElement('li');
      li.textContent = message;
      messageList?.append(li);
    });
    return;
  }
  
  try {
    const response = await fetch('https://lab4.api.clr-server.com/authentication/register', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify({
        'username': usernameInput,
        'email': emailInput,
        'password': passwordInput
      })
    });

    const data = await response.json();

    /* --------------------------- Failed registration -------------------------- */
    if (!response.ok) {
      messageList?.replaceChildren();
      const message = createDomElement('li', data.message);
      messageList?.append(message);
      throw new ApiError(
        data.message,
        response.status,
        data.error);
    }

    /* ------------------------- Successful registration ------------------------ */
    const form = document.querySelector<HTMLFormElement>('.log-in-form-content');
    form?.reset();
    messageList?.replaceChildren();
    const message = createDomElement('li', 'Kontoregistreringen lyckades');
    message.style.color = 'green';
    messageList?.append(message);

  } catch (error: any) {
    console.error("Status:", error.status);
    console.error("Error:", error.error);
    console.error("Message:", error.message);
  }
}

/**
 * @function createDomElement
 * @description Creates and returns an HTML element.
 */
function createDomElement(tag: string, text: string = ''): HTMLElement {
  const e = document.createElement(tag);
  e.textContent = text;
  return e;
}

/**
 * @function isInputEmpty
 * @description Checks if input is empty and adds warning message to an array.
 * @param input Input to check.
 * @param message Message to add to array in case of empty input.
 * @param array Array to store messsages.
 */
function isInputEmpty(input: string, message: string, array: Array<string>) {
  if(!input || input.trim() === "") {
      array.push(message);    
    }
}