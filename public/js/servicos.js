/* =========================================================
   SERVIÇOS — carrossel deslizável + paleta de tons
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- carrossel: páginas de 3 cards (2 no tablet, 1 no celular) ---------- */
    const palco = document.getElementById('sv-trilho');
    const faixa = document.getElementById('sv-faixa');
    if (palco && faixa) {
        const cards = Array.from(faixa.querySelectorAll('.sv-card'));
        const btnAnt = document.getElementById('sv-anterior');
        const btnProx = document.getElementById('sv-proximo');
        const pontos = document.getElementById('sv-pontos');
        let pagina = 0;
        let inicios = [0];

        const porPagina = function () {
            return Math.max(1, parseInt(getComputedStyle(palco).getPropertyValue('--por'), 10) || 1);
        };

        /* início de cada página: 0, 3, 6… (a última recua para mostrar sempre 3 cards cheios) */
        function calcularPaginas() {
            const por = porPagina();
            const ultimo = Math.max(0, cards.length - por);
            inicios = [];
            for (let i = 0; i < cards.length; i += por) inicios.push(Math.min(i, ultimo));
            inicios = inicios.filter(function (v, i) { return inicios.indexOf(v) === i; });

            pontos.innerHTML = '';
            inicios.forEach(function (_, i) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'sv-ponto';
                b.setAttribute('aria-label', 'Ir para a página ' + (i + 1));
                b.addEventListener('click', function () { ir(i); });
                pontos.appendChild(b);
            });
        }

        function ir(i) {
            pagina = Math.max(0, Math.min(inicios.length - 1, i));
            const alvo = cards[inicios[pagina]];
            faixa.style.transform = 'translateX(' + (-alvo.offsetLeft) + 'px)';

            const porta = inicios[pagina], por = porPagina();
            cards.forEach(function (c, n) {
                const visivel = n >= porta && n < porta + por;
                c.setAttribute('aria-hidden', visivel ? 'false' : 'true');
                c.querySelectorAll('a').forEach(function (a) { a.tabIndex = visivel ? 0 : -1; });
            });

            pontos.querySelectorAll('.sv-ponto').forEach(function (p, n) { p.classList.toggle('ativo', n === pagina); });
            if (btnAnt) btnAnt.disabled = pagina === 0;
            if (btnProx) btnProx.disabled = pagina === inicios.length - 1;
        }

        if (btnAnt) btnAnt.addEventListener('click', function () { ir(pagina - 1); });
        if (btnProx) btnProx.addEventListener('click', function () { ir(pagina + 1); });

        palco.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') { e.preventDefault(); ir(pagina + 1); }
            if (e.key === 'ArrowLeft')  { e.preventDefault(); ir(pagina - 1); }
        });

        /* deslizar com o dedo ou o mouse */
        let apertado = false, inicioX = 0, moveu = false;

        palco.addEventListener('pointerdown', function (e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            apertado = true; moveu = false; inicioX = e.clientX;
        });
        window.addEventListener('pointermove', function (e) {
            if (!apertado) return;
            if (Math.abs(e.clientX - inicioX) > 8) { moveu = true; palco.classList.add('arrastando'); }
        });
        window.addEventListener('pointerup', function (e) {
            if (!apertado) return;
            apertado = false;
            palco.classList.remove('arrastando');
            const dx = e.clientX - inicioX;
            if (moveu && Math.abs(dx) > 40) ir(pagina + (dx < 0 ? 1 : -1));
        });
        window.addEventListener('pointercancel', function () { apertado = false; palco.classList.remove('arrastando'); });

        palco.addEventListener('click', function (e) {
            if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; }
        }, true);

        let temporizador;
        window.addEventListener('resize', function () {
            clearTimeout(temporizador);
            temporizador = setTimeout(function () { calcularPaginas(); ir(Math.min(pagina, inicios.length - 1)); }, 120);
        });

        palco.querySelectorAll('img').forEach(function (img) { img.draggable = false; });
        calcularPaginas();
        ir(0);
    }

    /* ---------- paleta de tons ---------- */
    const paleta = document.getElementById('sv-paleta');
    const escolhido = document.getElementById('sv-paleta-escolhido');

    if (paleta && escolhido) {
        paleta.querySelectorAll('.sv-tom').forEach(function (btn) {
            btn.addEventListener('click', function () {
                paleta.querySelectorAll('.sv-tom').forEach(function (b) { b.classList.remove('ativo'); });
                btn.classList.add('ativo');

                escolhido.innerHTML = 'Tom <strong>' + btn.dataset.nivel + ' · ' + btn.dataset.nome + '</strong>' +
                    '<a href="' + (escolhido.dataset.agendar || '#') + '">Agendar coloração</a>';
            });
        });
    }
});
