const card = document.getElementById('card');
// RUTA DE TU SONIDO
const audio = new Audio('music.mp3'); 
let abierta = false;

card.addEventListener('click', () => {
    if (!abierta) {
        card.classList.add('open');
        abierta = true;
        
        audio.play();
        
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 }
        });
    } else {
        card.classList.remove('open');
        abierta = false;
        audio.pause();
        audio.currentTime = 0; // Reinicia el audio para que suene desde el principio la próxima vez
    }
});