
const BASE_URL = 'http://10.1.0.52:8088';
const ul_prenotazioni = document.getElementById('listaPrenotazioni');
const btn_cerca_prenotazione = document.getElementById('cercaPrenotazione')
const inp_nome_prenotazione = document.getElementById('nomePrenotazione')
const inp_cerca_citta = document.getElementById('cercaCitta');

let cache_citta = {}

btn_cerca_prenotazione.addEventListener('click', async function () {
    const response = await fetch(
        BASE_URL + '/reservations?name=' + inp_nome_prenotazione.value
    );

    const data = await response.json();

    ul_prenotazioni.innerHTML = "";

    data.forEach(prenotazione => {
        const li = document.createElement('li');
        li.textContent = prenotazione.name;
        ul_prenotazioni.appendChild(li);
    });
});


inp_cerca_citta.addEventListener('input', async function() {
    if (inp_cerca_citta.value.length > 3) {
        const r = await fetch(BASE_URL + '/cities?city=' + inp_cerca_citta.value);
        cache_citta = await r.json();
        console.log(cache_citta)
    }

    

})