const avatar = document.getElementById('avatar');
const nameEl = document.getElementById('name');
const emailEl = document.getElementById('email');
const countryEl = document.getElementById('country');
const button = document.getElementById('btn');

async function loadUser() {
    try {
        const response = await fetch('https://randomuser.me/api/');
        const data = await response.json();
        const user = data.results[0];

        avatar.src = user.picture.large;
        nameEl.textContent = `${user.name.first} ${user.name.last}`;
        emailEl.textContent = user.email;
        countryEl.textContent = user.location.country;
    } catch (error) {
        alert('Eroare la încărcarea utilizatorului!');
        console.error(error);
    }
}

// eveniment pe buton
button.addEventListener('click', loadUser);

// încărcare automată la pornire
loadUser();
