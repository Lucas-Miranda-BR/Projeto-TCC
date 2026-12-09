/* Navegação de telas pequenas (site e admin).
   Monta um "dock" fixo embaixo da tela: um botão central que, ao ser tocado,
   se expande para os dois lados mostrando as páginas acessíveis.
   Os links vêm do próprio menu da página (.client-top-menu / .admin-top-menu e,
   no admin, a sidebar), então qualquer link novo aparece sozinho. Se houver
   muitos itens (cliente logado, admin), cada lado rola na horizontal sem
   apertar nada. Também leva o sino de notificações para a barra de cima. */
(function () {
    if (window.__navMobileIniciado) return;
    window.__navMobileIniciado = true;

    var ICONES = {
        inicio:        '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/>',
        sobre:         '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/>',
        servicos:      '<circle cx="6" cy="6.5" r="2.6"/><circle cx="6" cy="17.5" r="2.6"/><path d="m8 8 12 9M8 16 20 7"/>',
        produtos:      '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
        carrinho:      '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/>',
        ia:            '<path d="M9.5 5.5Q11 12 17.5 13.5Q11 15 9.5 21.5Q8 15 1.5 13.5Q8 12 9.5 5.5Z"/><path d="M18 2.5Q18.7 5.3 21.5 6Q18.7 6.7 18 9.5Q17.3 6.7 14.5 6Q17.3 5.3 18 2.5Z"/>',
        agendamentos:  '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
        notificacoes:  '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>',
        perfil:        '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/>',
        padrao:        '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>'
    };

    function chave(texto, href) {
        var t = (texto + ' ' + href).toLowerCase();
        if (/notifica/.test(t)) return 'notificacoes';
        if (/agendamento|agendar/.test(t)) return 'agendamentos';
        if (/carrinho/.test(t)) return 'carrinho';
        if (/\/ia\b|\bia\b/.test(t)) return 'ia';
        if (/produto/.test(t)) return 'produtos';
        if (/servi/.test(t)) return 'servicos';
        if (/sobre/.test(t)) return 'sobre';
        if (/perfil/.test(t)) return 'perfil';
        if (/in[ií]cio|home|^\s*\/\s*$/.test(t)) return 'inicio';
        return 'padrao';
    }

    function svg(k) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONES[k] || ICONES.padrao) + '</svg>';
    }

    function rotulo(a) {
        var c = a.cloneNode(true);
        Array.prototype.forEach.call(c.querySelectorAll('.nav-icon, svg, i, .nav-badge'), function (n) { n.remove(); });
        return c.textContent.replace(/\s+/g, ' ').trim();
    }

    function mesmaPagina(href) {
        try {
            var u = new URL(href, location.href);
            if (u.origin !== location.origin) return false;
            var a = u.pathname.replace(/\/+$/, '') || '/';
            var b = location.pathname.replace(/\/+$/, '') || '/';
            return a === b || (a !== '/' && b.indexOf(a + '/') === 0);
        } catch (e) { return false; }
    }

    function coletar(admin) {
        var itens = [], vistos = {};
        function add(a, icone, badge) {
            var href = a.getAttribute('href');
            if (!href || href === '#' || /logout/.test(href) || vistos[href]) return;
            var nome = rotulo(a);
            if (!nome) return;
            vistos[href] = 1;
            itens.push({ href: href, nome: nome, icone: icone, badge: badge });
        }
        if (admin) {
            Array.prototype.forEach.call(document.querySelectorAll('.admin-sidebar .menu-item'), function (a) {
                var i = a.querySelector('i');
                add(a, i ? '<i class="' + i.className + '"></i>' : svg('padrao'));
            });
        }
        var menu = document.querySelector(admin ? '.admin-top-menu' : '.client-top-menu');
        if (menu) {
            Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) {
                var nome = rotulo(a);
                var b = a.querySelector('.nav-badge');
                add(a, svg(chave(nome, a.getAttribute('href') || '')), b ? b.textContent.trim() : '');
            });
        }
        return itens;
    }

    function criarDock(itens, admin) {
        var meio = Math.ceil(itens.length / 2);
        function lado(lista, classe) {
            var h = '<div class="dock-lado ' + classe + '">';
            lista.forEach(function (it) {
                h += '<a class="dock-item' + (mesmaPagina(it.href) ? ' ativo' : '') + '" href="' + it.href + '">' +
                     '<span class="dock-icone">' + it.icone + (it.badge ? '<b class="dock-badge">' + it.badge + '</b>' : '') + '</span>' +
                     '<span class="dock-nome">' + it.nome.replace(/</g, '&lt;') + '</span></a>';
            });
            return h + '</div>';
        }
        var d = document.createElement('div');
        d.className = 'dock';
        d.setAttribute('data-ctx', admin ? 'admin' : 'site');
        d.innerHTML =
            '<nav class="dock-barra" aria-label="Menu principal">' +
                lado(itens.slice(0, meio), 'esq') +
                '<button type="button" class="dock-botao" aria-expanded="false" aria-label="Abrir menu">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="h1" d="M4 7h16"/><path class="h2" d="M4 12h16"/><path class="h3" d="M4 17h16"/></svg>' +
                '</button>' +
                lado(itens.slice(meio), 'dir') +
            '</nav>';
        document.body.appendChild(d);
        document.body.classList.add('tem-dock');

        var botao = d.querySelector('.dock-botao');
        function alternar(abrir) {
            var aberto = typeof abrir === 'boolean' ? abrir : !d.classList.contains('aberto');
            d.classList.toggle('aberto', aberto);
            botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
            botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
            if (aberto) {
                var ativo = d.querySelectorAll('.dock-item.ativo');
                Array.prototype.forEach.call(ativo, function (a) { a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
            }
        }
        botao.addEventListener('click', function () { alternar(); });
        document.addEventListener('click', function (e) { if (!d.contains(e.target)) alternar(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') alternar(false); });
        window.addEventListener('pageshow', function () { alternar(false); });
    }

    /* site: botão hambúrguer na barra de cima, abre a lista de páginas logo abaixo dela */
    function menuNoTopo(barra, grupos) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'menu-burger';
        b.setAttribute('aria-expanded', 'false');
        b.setAttribute('aria-label', 'Abrir menu');
        b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="h1" d="M4 7h16"/><path class="h2" d="M4 12h16"/><path class="h3" d="M4 17h16"/></svg>';
        var painel = document.createElement('nav');
        painel.className = 'menu-painel';
        painel.setAttribute('aria-label', 'Menu principal');
        var h = '';
        if (grupos.length > 1) painel.classList.add('com-grupos');
        grupos.forEach(function (g) {
            if (grupos.length > 1) h += '<p class="menu-grupo">' + g.titulo + '</p>';
            g.itens.forEach(function (it) {
                h += '<a class="menu-link' + (mesmaPagina(it.href) ? ' ativo' : '') + '" href="' + it.href + '">' +
                     '<span class="menu-icone">' + it.icone + '</span>' +
                     '<span class="menu-nome">' + it.nome.replace(/</g, '&lt;') + '</span>' +
                     (it.badge ? '<b class="dock-badge menu-badge">' + it.badge + '</b>' : '') + '</a>';
            });
        });
        painel.innerHTML = h;
        var fundo = document.createElement('div');
        fundo.className = 'menu-fundo';
        fundo.addEventListener('click', function () { alternar(false); });
        barra.appendChild(b);
        document.body.appendChild(fundo);
        document.body.appendChild(painel);
        function alternar(abrir) {
            var aberto = typeof abrir === 'boolean' ? abrir : !barra.classList.contains('menu-aberto');
            barra.classList.toggle('menu-aberto', aberto);
            document.body.classList.toggle('menu-aberto', aberto);
            b.setAttribute('aria-expanded', aberto ? 'true' : 'false');
            b.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        }
        b.addEventListener('click', function () { alternar(); });
        document.addEventListener('click', function (e) { if (!barra.contains(e.target) && !painel.contains(e.target)) alternar(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') alternar(false); });
        window.addEventListener('pageshow', function () { alternar(false); });
    }

    /* sino de notificações também na barra de cima (o link original some do menu em telas pequenas) */
    function sinoNoTopo(barra) {
        var area = barra.querySelector('.client-user-area');
        if (!area || area.querySelector('.nav-sino')) return;
        var origem = Array.prototype.filter.call(barra.querySelectorAll('.client-top-menu a'), function (a) {
            return /notifica/i.test(a.getAttribute('href') || '');
        })[0];
        if (!origem) return;
        var b = origem.querySelector('.nav-badge');
        var a = document.createElement('a');
        a.className = 'client-icon-btn nav-sino';
        a.href = origem.getAttribute('href');
        a.title = 'Notificações';
        a.setAttribute('aria-label', 'Notificações');
        a.innerHTML = '<span class="nav-icon">' + svg('notificacoes') + (b ? '<span class="nav-badge">' + b.textContent.trim() + '</span>' : '') + '</span>';
        var perfil = area.querySelector('.client-profile');
        if (perfil) area.insertBefore(a, perfil.nextSibling); else area.insertBefore(a, area.firstChild);
    }

    /* tabelas do admin: cada célula recebe o título da coluna (usado nos cartões do celular) */
    function tabelasEmCartoes() {
        Array.prototype.forEach.call(document.querySelectorAll('.admin-main table'), function (t) {
            if (t.classList.contains('clientes-table') || t.classList.contains('tabela-cartao') || t.classList.contains('tabela-compacta')) return;
            if (t.classList.contains('dash-tabela') || t.classList.contains('procedimentos-table') || t.classList.contains('adm-tabela')) { t.classList.add('tabela-compacta'); return; }
            var ths = t.querySelectorAll('thead th');
            if (!ths.length) return;
            var nomes = Array.prototype.map.call(ths, function (th) { return th.textContent.replace(/\s+/g, ' ').trim(); });
            Array.prototype.forEach.call(t.querySelectorAll('tbody tr'), function (tr) {
                Array.prototype.forEach.call(tr.children, function (td, i) {
                    if (!td.hasAttribute('data-label')) td.setAttribute('data-label', nomes[i] || '');
                });
            });
            t.classList.add('tabela-cartao');
        });
    }

    function iniciar() {
        tabelasEmCartoes();
        var admin = !!document.querySelector('.admin-layout');
        var barra = document.querySelector(admin ? '.admin-navbar' : '.client-navbar') || document.querySelector('.client-navbar');
        if (!barra) return;
        var site = coletar(false);
        var grupos = [];
        if (admin) {
            var painel = coletar(true).filter(function (it) {
                return !site.some(function (x) { return x.href === it.href; });
            });
            if (site.length) grupos.push({ titulo: 'Site', itens: site });
            if (painel.length) grupos.push({ titulo: 'Admin', itens: painel });
        } else if (site.length) {
            grupos.push({ titulo: '', itens: site });
        }
        /* barra transparente no topo; ganha fundo branco ao rolar a página */
        function rolagem() { barra.classList.toggle('rolou', (window.pageYOffset || document.documentElement.scrollTop) > 8); }
        window.addEventListener('scroll', rolagem, { passive: true });
        rolagem();
        sinoNoTopo(barra);
        if (grupos.length) menuNoTopo(barra, grupos);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();
