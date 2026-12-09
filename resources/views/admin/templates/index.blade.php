@extends('layouts.app')

@push('css')
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="{{ asset('css/admin/dashboard.css') }}">
<link rel="stylesheet" href="{{ asset('css/admin/admin-base.css') }}">
@endpush

@section('content')

<div class="admin-layout">

    @include('components.admin.sidebar')

    <div class="admin-main">

        @include('components.admin.navbar')

        <main class="adm-pagina adm-pagina-larga">

            <a href="{{ route('admin.notificacoes') }}" class="adm-voltar">
                <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
                Voltar
            </a>

            <div class="adm-cabecalho">
                <span class="breadcrumb-admin">Painel > Notificações > <strong>Templates</strong></span>
                <h1>Templates de notificações</h1>
                <p>Gerencie os textos enviados automaticamente pelo sistema.</p>
            </div>

            @if (session('error'))
                <div class="adm-alerta adm-alerta-erro">{{ session('error') }}</div>
            @endif

            @if (session('success'))
                <div class="adm-alerta adm-alerta-ok">{{ session('success') }}</div>
            @endif

            @if($errors->any())
                <div class="adm-alerta adm-alerta-erro">
                    @foreach($errors->all() as $erro)
                        <p>{{ $erro }}</p>
                    @endforeach
                </div>
            @endif

            <div class="adm-tabela-wrap">
                <table class="adm-tabela tabela-compacta">
                    <thead>
                        <tr>
                            <th>Quando ocorrer</th>
                            <th>Título da mensagem</th>
                            <th class="col-acoes">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($templates as $template)
                            <tr>
                                <td><span class="adm-etiqueta">{{ $template->tipo }}</span></td>
                                <td>{{ $template->titulo }}</td>
                                <td class="col-acoes">
                                    <a href="{{ route('admin.templates.edit', $template->template_notificacao_id) }}" class="btn-editar">
                                        <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                                        Editar
                                    </a>
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="3" class="adm-vazio">Nenhum template encontrado.</td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>

        </main>

    </div>

</div>

@endsection

