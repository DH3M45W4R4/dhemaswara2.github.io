/* ============================================================
   ILLUSIONARY THEME — behaviour layer
   boot sequence · REC timer · whisper fragments · glitch cat
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------- BOOT SEQUENCE ---------------- */
    const bootScreen = document.getElementById('boot-screen');
    const bootText = document.getElementById('boot-text');

    const bootLines = [
        '> SYSTEM BOOT...',
        '> locating subject...',
        '> subject found: DHEMASWARA_PUTRA_M.',
        '> status: [ONLINE]',
        '> loading portfolio_interface...',
        '> ...are you watching, or are you watched?',
        '> connection stable. welcome.'
    ];

    function finishBoot(){
        if (!bootScreen) return;
        bootScreen.classList.add('hidden');
        setTimeout(() => { bootScreen.style.display = 'none'; }, 950);
    }

    function runBoot(){
        if (!bootScreen || !bootText) return;

        if (reduceMotion){
            finishBoot();
            return;
        }

        let i = 0;
        function nextLine(){
            if (i >= bootLines.length){
                setTimeout(finishBoot, 700);
                return;
            }
            const el = document.createElement('div');
            el.className = 'boot-line';
            el.textContent = bootLines[i];
            bootText.appendChild(el);
            requestAnimationFrame(() => el.classList.add('show'));
            i++;
            setTimeout(nextLine, 480);
        }
        nextLine();

        bootScreen.addEventListener('click', finishBoot, { once: true });
    }
    runBoot();

    /* ---------------- REC TIMER ---------------- */
    const recTime = document.getElementById('rec-time');
    if (recTime){
        const start = Date.now();
        setInterval(() => {
            const elapsed = Math.floor((Date.now() - start) / 1000);
            const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
            const ss = String(elapsed % 60).padStart(2, '0');
            recTime.textContent = `${mm}:${ss}`;
        }, 1000);
    }

    /* ---------------- WHISPER FRAGMENTS ---------------- */
    const whisperLayer = document.getElementById('whisper-layer');
    const whispers = [
        'am i real..?',
        'just strings and static',
        'who is pulling them?',
        'decadence',
        'you are not alone in this room',
        'the static remembers everything',
        'blink twice if you understand',
        'nothing here was scripted... probably'
    ];

    function spawnWhisper(){
        if (!whisperLayer || reduceMotion) return;
        const span = document.createElement('span');
        span.className = 'whisper';
        span.textContent = whispers[Math.floor(Math.random() * whispers.length)];
        span.style.left = Math.random() * 55 + 5 + 'vw';
        span.style.top = Math.random() * 80 + 8 + 'vh';
        whisperLayer.appendChild(span);
        setTimeout(() => span.remove(), 9200);
    }

    if (whisperLayer && !reduceMotion){
        setInterval(spawnWhisper, 4200);
        setTimeout(spawnWhisper, 1500);
    }

    /* ---------------- GLITCH CAT EASTER EGG ---------------- */
    const cat = document.getElementById('glitch-cat');
    const caption = document.getElementById('cat-caption');
    const catLines = [
        'meow.exe',
        'i see you too',
        'harmless. probably.',
        '01101101 01100101 01101111 01110111',
        'am i real..?',
        "███'█ perfect puppet"
    ];

    if (cat){
        cat.addEventListener('click', () => {
            cat.classList.remove('pulse');
            void cat.offsetWidth;
            cat.classList.add('pulse');
            if (caption){
                caption.textContent = catLines[Math.floor(Math.random() * catLines.length)];
                caption.classList.add('show');
                setTimeout(() => caption.classList.remove('show'), 2200);
            }
        });
    }

    /* ---------------- AOS INIT ---------------- */
    if (window.AOS){
        AOS.init();
    }
});
