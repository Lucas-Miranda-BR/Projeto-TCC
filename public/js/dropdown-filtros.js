/* Dropdowns de Categoria e Marca (página pública de produtos).
   Botão que abre/fecha uma lista; a opção escolhida vai para o campo hidden
   do mesmo grupo, que é enviado pelo formulário ao clicar em "Filtrar". */
(function () {
    function iniciar() {
        var dropdowns = document.querySelectorAll('.produtos-filtros [data-dropdown]');

        function fechar(d) {
            d.classList.remove('aberto');
            var t = d.querySelector('.dropdown-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
        }
        function fecharTodos(exceto) {
            dropdowns.forEach(function (d) { if (d !== exceto) fechar(d); });
        }

        dropdowns.forEach(function (d) {
            var trigger = d.querySelector('.dropdown-trigger');
            var valor = d.querySelector('.dropdown-valor');
            var opcoes = d.querySelectorAll('.dropdown-opcao');
            var campo = d.parentElement.querySelector('input[type="hidden"]');
            if (!trigger || !valor) return;

            trigger.addEventListener('click', function () {
                var abrir = !d.classList.contains('aberto');
                fecharTodos(d);
                d.classList.toggle('aberto', abrir);
                trigger.setAttribute('aria-expanded', String(abrir));
            });

            opcoes.forEach(function (op) {
                op.addEventListener('click', function () {
                    if (campo) campo.value = op.dataset.value || '';
                    valor.textContent = op.textContent.trim();
                    opcoes.forEach(function (o) {
                        o.classList.toggle('selecionada', o === op);
                        o.setAttribute('aria-selected', String(o === op));
                    });
                    fechar(d);
                    trigger.focus();
                });
            });

            d.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') { fechar(d); trigger.focus(); }
            });
        });

        document.addEventListener('click', function (e) {
            if (!(e.target instanceof Element) || !e.target.closest('.produtos-filtros [data-dropdown]')) fecharTodos(null);
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();
