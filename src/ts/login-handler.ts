/**
 * @file Login handler
 * @module LoginHandler
 * @description Handles the logic for logging in and out.
 */

export async function loggedInStatusOnLoad(): Promise<void> {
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
      const data = await response.json();
      applyLoggedInUI();
    }
  } catch (error) {

  }
}

/**
 * @function applyLoggedInUI
 * @description Runs code to apply logged in UI to DOM.
 */
function applyLoggedInUI(): void {
  toggleLogOutButton();
  toggleLoggedInStatus(true);
}

/**
 * @function applyLoggedOutUI
 * @description Runs code to apply logged out UI to DOM.
 */
function applyLoggedOutUI(): void {
  toggleLogOutButton();
  toggleLoggedInStatus(false);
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