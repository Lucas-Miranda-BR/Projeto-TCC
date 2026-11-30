<link
    rel="stylesheet"
    href="{{ asset('css/admin/dashboard.css') }}"
>

{{-- ajustes comuns a todo o painel (fundo, títulos, fontes, navbar, botões) --}}
<link
    rel="stylesheet"
    href="{{ asset('css/admin/admin-base.css') }}"
>

<aside class="admin-sidebar">

    <div class="sidebar-header">

        <h2>
            Sempre Diva
        </h2>

        <span>
            Painel de Administração
        </span>

    </div>


    <nav class="sidebar-menu">

        <p class="menu-title">
            Operação
        </p>


        <a
            href="{{ route('admin.dashboard') }}"
            class="menu-item {{
                request()->routeIs('admin.dashboard')
                    ? 'active'
                    : ''
            }}"
        >

            <i class="bi bi-grid"></i>

            <span>
                Dashboard
            </span>

        </a>


        <a
            href="{{ route('admin.notificacoes') }}"
            class="menu-item {{
                request()->routeIs('admin.notificacoes')
                    ? 'active'
                    : ''
            }}"
        >

            <i class="bi bi-bell"></i>

            <span>
                Notificações
            </span>

        </a>

        <a
            href="{{ route('admin.clientes') }}"
            class="menu-item {{
                request()->routeIs('admin.clientes')
                    ? 'active'
                    : ''
            }}"
        >

            <i class="bi bi-people"></i>

            <span>
                Clientes
            </span>

        </a>


        <p class="menu-title">
            Comercial
        </p>


        <a
            href="{{ route('admin.produtos.index') }}"
            class="menu-item {{
                request()->routeIs('admin.produtos.*')
                    ? 'active'
                    : ''
            }}"
        >

            <i class="bi bi-bag"></i>

            <span>
                Produtos
            </span>

        </a>


        <a
            href="{{ route('admin.procedimentos.index') }}"
            class="menu-item {{
                request()->routeIs('admin.procedimentos.*')
                    ? 'active'
                    : ''
            }}"
        >

            <i class="bi bi-scissors"></i>

            <span>
                Procedimentos
            </span>

        </a>

        <a
        href="{{ route('admin.agendamentos') }}"
        class="menu-item {{
            request()->routeIs('admin.agendamentos')
                ? 'active'
                : ''
        }}"
    >

        <i class="bi bi-calendar3"></i>

        <span>
            Agendamentos
        </span>

    </a>

    <a
        href="{{ route('admin.descontos.index') }}"
        class="menu-item {{
            request()->routeIs('admin.descontos.*')
                ? 'active'
                : ''
        }}"
    >

        <i class="bi bi-tag"></i>

        <span>
            Descontos
        </span>

    </a>

    </nav>

</aside>
{{-- JS comum do painel (preço compacto, tooltips) --}}
<script src="{{ asset('js/admin/admin-base.js') }}" defer></script>
<script src="{{ asset('js/admin/admin-select.js') }}" defer></script>
