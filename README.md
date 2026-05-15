# ◈ Laboration 4 Webbplats
Detta repository innehåller webbplatsen för laboration 4 i kursen DT207G


## ✦ Projektbeskrivning
Denna webbplats innehåller ett registrerings- och inloggningssytem med hjälp av att API. När man loggar in sparas en token i local sotrage vilket betyder att så länge den är giltlig behöver man inte logg in igen även efter siduppdatering. All input valideras innan det skicaks till API:t.

## ⚙ Funktioner
* **Token:** Efter lyckad inloggning sparas en jsonwebtoken till local storage som man får från API:t.  
* **Skyddad data:** Genom att använda sin sparade token kan man verifiera sin identitet till API:et och hämta data som endast inloggade användare har tillgång till.

## ⌨ Installation & Setup

1. **Klona projektet:**
   ```bash
   git clone https://github.com/CLR2001/DT207G-laboration4-frontend.git
   ```
2. **Installera beroenden:**
   ```bash
   npm install
   ```
3. **Starta projektet:**
   ```bash
   npm run dev
   ```
   Eller
   ```bash
   npm run build
   npm run preview
   ```

## ⬀ Länk till webbplats
[Webbplats](https://dt207g-laboration4.clr-server.com/)

## ⬢ Utvecklare
**Ludvig Rosenqvist** — *Student*
🔗 [GitHub](https://github.com/CLR2001)
