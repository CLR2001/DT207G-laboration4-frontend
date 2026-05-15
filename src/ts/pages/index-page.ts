const template = document.createElement('template');
template.innerHTML = `
<section class="main-content index-main">
  <section class="main-section">
    <div class="log-in-form">
      <div class="log-in-form-header">
        <button class="log-in-ui-button" data-active="true">Logga in</button>
        <button class="register-ui-button" data-active="false">Registrering</button>
      </div>
      <form class="log-in-form-content">
        <div>
          <label for="username" id="username-label">Användarnamn</label>
          <input type="text" name="username" id="username">
        </div>
        <div>
          <label for="e-mail" class="e-mail">E-post</label>
          <input type="email" class="e-mail" name="e-mail" id="e-mail">
        </div>
        <div>
          <label for="password">Lösenord</label>
          <input type="password" name="password" id="password" autocomplete="off">
        </div>
        <div class="buttons-container">
          <button class="log-in-button">Logga in</button>
          <button class="register-button">Registrera</button>
          <button class="clear-button">Rensa</button>
        </div>
        <ul class="message-list"></ul>
      </form>
    </div>
    <button class="secret-button">Hämta hemlig data</button>
  </section>
</section>
`;
export const pageTemplate = template;