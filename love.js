const music = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicBtn.textContent = '🎵';
        } else {
            music.play();
            musicBtn.textContent = '⏸';
        }
        isPlaying = !isPlaying;
    });
    document.body.addEventListener('click', () => {
        if (!isPlaying) {
            music.play();
            musicBtn.textContent = '⏸';
            isPlaying = true;
        }
    }, { once: true });