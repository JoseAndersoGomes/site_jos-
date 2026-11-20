/* Meu Mundo NBA — desafio de arremesso */
(function () {
    'use strict';

    var game = document.getElementById('simGame');
    if (!game) return;

    var court = document.getElementById('simCourt');
    var scoreElement = document.getElementById('simScore');
    var shotsElement = document.getElementById('simShots');
    var bestElement = document.getElementById('simBest');
    var marker = document.getElementById('simMarker');
    var messageElement = document.getElementById('simMessage');
    var startButton = document.getElementById('simStart');
    var shootButton = document.getElementById('simShoot');
    var resetButton = document.getElementById('simReset');

    var TOTAL_SHOTS = 10;
    var playing = false;
    var frozen = false;
    var shots = 0;
    var score = 0;
    var markerPosition = 0;
    var direction = 1;
    var speed = 0.55;
    var lastTime = 0;
    var animationId = null;
    var best = loadBest();

    function loadBest() {
        try {
            return parseInt(window.localStorage.getItem('mmnba_sim_best') || '0', 10) || 0;
        } catch (error) {
            return 0;
        }
    }

    function saveBest(value) {
        try {
            window.localStorage.setItem('mmnba_sim_best', String(value));
        } catch (error) {
            /* armazenamento indisponível: o jogo continua normalmente */
        }
    }

    function updateScoreboard() {
        scoreElement.textContent = score;
        shotsElement.textContent = shots + '/' + TOTAL_SHOTS;
        bestElement.textContent = best;
    }

    function setMessage(text, tone) {
        messageElement.textContent = text;
        messageElement.className = 'sim-message' + (tone ? ' sim-message--' + tone : '');
    }

    function loop(timestamp) {
        if (!playing) return;

        if (!lastTime) lastTime = timestamp;
        var delta = Math.min((timestamp - lastTime) / 1000, 0.05);
        lastTime = timestamp;

        if (!frozen) {
            markerPosition += direction * speed * 100 * delta;

            if (markerPosition >= 100) {
                markerPosition = 100;
                direction = -1;
            } else if (markerPosition <= 0) {
                markerPosition = 0;
                direction = 1;
            }

            marker.style.left = markerPosition + '%';
        }

        animationId = window.requestAnimationFrame(loop);
    }

    function startGame() {
        window.cancelAnimationFrame(animationId);

        playing = true;
        frozen = false;
        shots = 0;
        score = 0;
        markerPosition = 0;
        direction = 1;
        speed = 0.55;
        lastTime = 0;
        marker.style.left = '0%';

        court.classList.remove('is-made', 'is-missed');
        startButton.disabled = true;
        startButton.textContent = 'Desafio em andamento';
        shootButton.disabled = false;
        resetButton.disabled = false;

        updateScoreboard();
        setMessage('Marcador liberado. Escolha o momento do arremesso.', 'ready');

        animationId = window.requestAnimationFrame(loop);
    }

    function shoot() {
        if (!playing || frozen || shots >= TOTAL_SHOTS) return;

        frozen = true;
        shootButton.disabled = true;

        var distance = Math.abs(markerPosition - 50);
        var points = 0;
        var label = '';
        var tone = '';

        if (distance <= 4) {
            points = 3;
            label = 'Cesta de três!';
            tone = 'perfect';
        } else if (distance <= 9) {
            points = 2;
            label = 'Boa! Dois pontos.';
            tone = 'good';
        } else if (distance <= 15) {
            points = 1;
            label = 'Entrou por pouco. Um ponto.';
            tone = 'ok';
        } else {
            points = 0;
            label = 'Errou o aro. Tente de novo.';
            tone = 'miss';
        }

        score += points;
        shots += 1;
        updateScoreboard();

        court.classList.remove('is-made', 'is-missed');
        void court.offsetWidth;
        court.classList.add(points > 0 ? 'is-made' : 'is-missed');

        setMessage(label, tone);

        window.setTimeout(function () {
            if (shots >= TOTAL_SHOTS) {
                endGame();
                return;
            }

            frozen = false;
            shootButton.disabled = false;
            speed = 0.55 + shots * 0.05;
            setMessage('Próximo arremesso. O marcador está mais rápido.', 'ready');
        }, 760);
    }

    function endGame() {
        playing = false;
        frozen = false;
        window.cancelAnimationFrame(animationId);

        startButton.disabled = false;
        startButton.textContent = 'Jogar novamente';
        shootButton.disabled = true;

        var newRecord = false;

        if (score > best) {
            best = score;
            newRecord = true;
            saveBest(best);
        }

        updateScoreboard();

        var rank = 'Banco com potencial';
        if (score >= 24) {
            rank = 'MVP das Finais';
        } else if (score >= 16) {
            rank = 'All-Star';
        } else if (score >= 8) {
            rank = 'Titular';
        }

        setMessage(
            'Fim do desafio: ' + score + ' pontos. ' + rank + '.' + (newRecord ? ' Novo recorde!' : ''),
            score >= 16 ? 'perfect' : 'good'
        );
    }

    function resetGame() {
        playing = false;
        frozen = false;
        window.cancelAnimationFrame(animationId);

        shots = 0;
        score = 0;
        markerPosition = 0;
        direction = 1;
        speed = 0.55;
        lastTime = 0;

        marker.style.left = '0%';
        court.classList.remove('is-made', 'is-missed');
        startButton.disabled = false;
        startButton.textContent = 'Começar desafio';
        shootButton.disabled = true;
        resetButton.disabled = false;

        updateScoreboard();
        setMessage('Clique em começar para liberar o marcador.', 'ready');
    }

    startButton.addEventListener('click', startGame);
    shootButton.addEventListener('click', shoot);
    resetButton.addEventListener('click', resetGame);

    document.addEventListener('keydown', function (event) {
        if (event.code !== 'Space') return;

        var tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (shootButton.disabled) return;

        event.preventDefault();
        shoot();
    });

    document.addEventListener('visibilitychange', function () {
        if (document.hidden) lastTime = 0;
    });

    updateScoreboard();
})();
