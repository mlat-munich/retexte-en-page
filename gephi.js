// Lädt die Netzwerkgrafik erst nach Klick (vorher keine Verbindung zu lite.gephi.org).
const box = document.getElementById('netzwerk');
const hinweis = document.getElementById('netz-hinweis');

document.getElementById('netz-laden').addEventListener('click', async () => {
    // Macht aus dem relativen Pfad die volle Adresse auf GitHub Pages
    const datei = new URL(box.dataset.datei, window.location.href).href;

    if (location.protocol === 'file:') {
        hinweis.textContent = 'Die Grafik funktioniert erst online (GitHub Pages), nicht beim lokalen Öffnen.';
        return;
    }
    const antwort = await fetch(datei, { method: 'HEAD' }).catch(() => null);
    if (!antwort || !antwort.ok) {
        hinweis.textContent = 'Datei nicht gefunden: ' + box.dataset.datei;
        return;
    }
    const rahmen = document.createElement('iframe');
    rahmen.src = 'https://lite.gephi.org/?file=' + encodeURIComponent(datei);
    rahmen.title = 'Netzwerkanalyse';
    rahmen.allowFullscreen = true;
    box.classList.add('aktiv');
    box.replaceChildren(rahmen);
});
