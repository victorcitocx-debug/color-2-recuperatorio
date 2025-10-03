document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');

    let currentPageIndex = 0;
    let isFirstClick = true;

    // Audios
    const audios = {
        'page-1': document.getElementById('audio-page-1'),
        'page-2': document.getElementById('audio-page-2'),
        'page-3': document.getElementById('audio-page-3'),
        'background-music': document.getElementById('background-music'),
        'click-sound': document.getElementById('click-sound')
    };

    // Lista de audios de narración
    const narrationKeys = ['page-1', 'page-2', 'page-3'];

    // 🎚 Ajustes de volumen individual
    if (audios['page-1']) audios['page-1'].volume = 0.8; // moderado
    if (audios['page-2']) audios['page-2'].volume = 0.6; // más suave
    if (audios['page-3']) audios['page-3'].volume = 0.8; // moderado

    if (audios['background-music']) audios['background-music'].volume = 0.1; // música de fondo suave
    if (audios['click-sound']) audios['click-sound'].volume = 0.5; // clic moderado

    // 🔇 Detener narraciones
    function stopPageAudios() {
        narrationKeys.forEach(key => {
            if (audios[key]) {
                audios[key].pause();
                audios[key].currentTime = 0; // reinicia
            }
        });
    }

    // ▶️ Reproducir narración de la página actual
    function playCurrentPageAudio() {
        const currentPageId = pages[currentPageIndex].id;
        const currentAudio = audios[currentPageId];
        if (currentAudio) {
            currentAudio.currentTime = 0; // arranca limpio
            currentAudio.play().catch(() => {});
        }
    }

    // 🟢 Primer click → activar música de fondo y audio
    function handleFirstInteraction() {
        if (audios['background-music']) {
            audios['background-music'].play().catch(() => {});
        }
        playCurrentPageAudio();
        isFirstClick = false;
    }

    // 📄 Cambio de página
    function changePage(direction) {
        // Oculta página actual
        pages[currentPageIndex].classList.remove('active');

        if (direction === 'next') {
            currentPageIndex = (currentPageIndex + 1) % pages.length;
        } else if (direction === 'prev') {
            currentPageIndex = (currentPageIndex - 1 + pages.length) % pages.length;
        }

        // Muestra nueva página
        pages[currentPageIndex].classList.add('active');

        // 🔊 Sonido de clic SOLO si no es la portada (page-0)
        if (pages[currentPageIndex].id !== 'page-0' && audios['click-sound']) {
            audios['click-sound'].currentTime = 0;
            audios['click-sound'].play().catch(() => {});
        }

        // Maneja audio de narración
        stopPageAudios();
        playCurrentPageAudio();
    }

    // Inicializa la primera página (solo portada activa)
    pages.forEach((page, index) => {
        if (index === 0) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });

    // Eventos botones
    nextBtn.addEventListener('click', () => {
        if (isFirstClick) {
            handleFirstInteraction();
        }
        changePage('next');
    });

    prevBtn.addEventListener('click', () => {
        if (isFirstClick) {
            handleFirstInteraction();
        }
        changePage('prev');
    });
});
