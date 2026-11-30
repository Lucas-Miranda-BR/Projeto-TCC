/* Arrastar e soltar imagem (estilo WhatsApp Web).
   Ao arrastar um arquivo para qualquer ponto da página, aparece uma janela
   "Arraste aqui". Ao soltar, a imagem entra no campo de foto da página e a
   pré-visualização é atualizada. Usado em Produtos (cadastrar/editar) e
   Procedimentos (cadastrar). */
(function () {

    /* pré-visualização (a mesma usada nos campos de foto) */
    if (typeof window.previewImagem !== 'function') {
        window.previewImagem = function (event, idImagem) {
            var img = document.getElementById(idImagem);
            var arq = event.target.files && event.target.files[0];
            if (!img || !arq) return;
            var leitor = new FileReader();
            leitor.onload = function (e) { img.src = e.target.result; img.style.display = 'block'; };
            leitor.readAsDataURL(arq);
        };
    }

    var TIPOS = ['image/jpeg', 'image/png', 'image/webp'];
    var contador = 0;
    var janela = null;
    var timerErro = null;

    function criarJanela() {
        janela = document.createElement('div');
        janela.className = 'drop-janela';
        janela.setAttribute('aria-hidden', 'true');
        janela.innerHTML =
            '<div class="drop-caixa">' +
              '<span class="drop-icone"><svg viewBox="0 0 24 24"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg></span>' +
              '<strong class="drop-titulo">Arraste aqui</strong>' +
              '<span class="drop-texto">Solte a imagem para adicioná-la (JPG, PNG ou WEBP)</span>' +
            '</div>';
        document.body.appendChild(janela);
    }

    function temArquivo(e) {
        var t = e.dataTransfer && e.dataTransfer.types;
        if (!t) return false;
        for (var i = 0; i < t.length; i++) { if (t[i] === 'Files') return true; }
        return false;
    }

    function campoDestino() {
        var campos = Array.prototype.slice.call(document.querySelectorAll('.admin-main input[type="file"]'));
        if (!campos.length) return null;

        /* prefere o campo visível; se o painel "Novo produto" estiver fechado, abre */
        var visivel = campos.filter(function (c) { return c.offsetParent !== null; })[0];
        if (visivel) return visivel;

        var d = campos[0].closest('details');
        if (d) { d.open = true; }
        return campos[0];
    }

    function mostrar() { if (!janela) criarJanela(); janela.classList.remove('erro'); janela.classList.add('ativa'); }
    function esconder() { if (janela) janela.classList.remove('ativa'); contador = 0; }

    function erro(msg) {
        if (!janela) criarJanela();
        janela.classList.add('ativa', 'erro');
        janela.querySelector('.drop-titulo').textContent = 'Arquivo não aceito';
        janela.querySelector('.drop-texto').textContent = msg;
        clearTimeout(timerErro);
        timerErro = setTimeout(function () {
            esconder();
            janela.classList.remove('erro');
            janela.querySelector('.drop-titulo').textContent = 'Arraste aqui';
            janela.querySelector('.drop-texto').textContent = 'Solte a imagem para adicioná-la (JPG, PNG ou WEBP)';
        }, 2200);
    }

    document.addEventListener('DOMContentLoaded', function () {

        if (!document.querySelector('.admin-main input[type="file"]')) return;

        document.addEventListener('dragenter', function (e) {
            if (!temArquivo(e)) return;
            e.preventDefault();
            contador++;
            mostrar();
        });

        document.addEventListener('dragover', function (e) {
            if (!temArquivo(e)) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
        });

        document.addEventListener('dragleave', function (e) {
            if (!temArquivo(e)) return;
            contador = Math.max(0, contador - 1);
            if (contador === 0) esconder();
        });

        document.addEventListener('drop', function (e) {
            if (!temArquivo(e)) return;
            e.preventDefault();
            contador = 0;

            var arq = e.dataTransfer.files && e.dataTransfer.files[0];
            if (!arq) { esconder(); return; }

            if (TIPOS.indexOf(arq.type) === -1) {
                erro('Envie uma imagem nos formatos JPG, PNG ou WEBP.');
                return;
            }

            var campo = campoDestino();
            if (!campo) { esconder(); return; }

            var lista = new DataTransfer();
            lista.items.add(arq);
            campo.files = lista.files;
            campo.dispatchEvent(new Event('change', { bubbles: true }));

            esconder();
            campo.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
    });
})();
