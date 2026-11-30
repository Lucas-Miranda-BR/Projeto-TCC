/*
- produtos.js
- Funcionalidades da página de produtos:
- 1. Garante o carregamento e exibição das imagens preenchendo o container.
- 2. Controla os dropdowns dos filtros.
 */

(function () {

    function iniciarQuandoDOMPronto(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback, { once: true });
        } else {
            callback();
        }
    }

    iniciarQuandoDOMPronto(function () {

        var imgs = Array.prototype.slice.call(
            document.querySelectorAll('.produtos-page .produto-imagem img')
        );

        imgs.forEach(function (img) {
            var area = img.closest('.produto-imagem');
            if (area) {
                area.classList.add('produto-imagem--preencher');
            }
            img.classList.add('fundo-ok');
        });


        /*
- DROPDOWNS DOS FILTROS
         */

        const dropdowns = document.querySelectorAll(
            '.produtos-filtros [data-dropdown]'
        );

        function fecharTodos(excecao) {
            dropdowns.forEach(function (dropdown) {
                if (dropdown !== excecao) {
                    dropdown.classList.remove('aberto');

                    const trigger = dropdown.querySelector('.dropdown-trigger');

                    if (trigger) {
                        trigger.setAttribute('aria-expanded', 'false');
                    }
                }
            });
        }

        dropdowns.forEach(function (dropdown) {
            const trigger = dropdown.querySelector('.dropdown-trigger');
            const valor = dropdown.querySelector('.dropdown-valor');
            const opcoes = dropdown.querySelectorAll('.dropdown-opcao');

            const input = dropdown.parentElement
                ? dropdown.parentElement.querySelector('input[type="hidden"]')
                : null;

            if (!trigger || !valor) {
                return;
            }

            trigger.addEventListener('click', function () {
                const abrir = !dropdown.classList.contains('aberto');

                fecharTodos(dropdown);

                dropdown.classList.toggle('aberto', abrir);
                trigger.setAttribute('aria-expanded', String(abrir));
            });

            opcoes.forEach(function (opcao) {
                opcao.addEventListener('click', function () {
                    if (input) {
                        input.value = opcao.dataset.value || '';
                        input.dispatchEvent(new Event('change', {
                            bubbles: true
                        }));
                    }

                    valor.textContent = opcao.textContent.trim();

                    opcoes.forEach(function (item) {
                        const selecionada = item === opcao;

                        item.classList.toggle('selecionada', selecionada);
                        item.setAttribute('aria-selected', String(selecionada));
                    });

                    dropdown.classList.remove('aberto');
                    trigger.setAttribute('aria-expanded', 'false');
                });
            });

            trigger.addEventListener('keydown', function (event) {
                if (event.key === 'Escape') {
                    dropdown.classList.remove('aberto');
                    trigger.setAttribute('aria-expanded', 'false');
                }
            });
        });

        document.addEventListener('click', function (event) {
            if (
                !(event.target instanceof Element) ||
                !event.target.closest('.produtos-filtros [data-dropdown]')
            ) {
                fecharTodos(null);
            }
        });

    });

})();