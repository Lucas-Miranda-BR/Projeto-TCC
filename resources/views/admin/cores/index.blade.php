@extends('layouts.app')

@push('css')
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="{{ asset('css/admin/dashboard.css') }}">
<link rel="stylesheet" href="{{ asset('css/admin/tipos.css') }}">
<link rel="stylesheet" href="{{ asset('css/admin/admin-base.css') }}">
@endpush

@section('content')

<div class="admin-layout">

    @include('components.admin.sidebar')

    <div class="admin-main">

        @include('components.admin.navbar')

        <main class="tipos-content">

            <div class="tipos-header">

                <a href="{{ route('admin.procedimentos.index') }}" class="adm-voltar">
                    <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
                    Voltar
                </a>
                <span class="breadcrumb-admin">
                    Painel >
                    <strong>Cores</strong>
                </span>

                <h1>Gerenciar cores</h1>

                <p>Cadastre, edite ou remova as cores registradas.</p>

            </div>

            @if(session('success'))
                <div class="alert-success">{{ session('success') }}</div>
            @endif

            @if(session('error'))
                <div class="alert-errors">{{ session('error') }}</div>
            @endif

            @if($errors->any())
                <div class="alert-errors">
                    <ul>
                        @foreach($errors->all() as $error)
                            <li>{{ $error }}</li>
                        @endforeach
                    </ul>
                </div>
            @endif

            <section class="novo-tipo">

                <h2>Nova cor</h2>

                <form action="{{ route('admin.cores.store') }}" method="POST" class="form-linha">
                    @csrf

                    <div class="form-group">
                        <label for="nome">Nome da cor</label>
                        <label for="estoque">Estoque inicial</label>

                        <input type="text" name="nome" id="nome" value="{{ old('nome') }}" placeholder="Ex: Rosa" autocomplete="off" required>
                        <input type="number" name="estoque" id="estoque" value="{{ old('estoque') }}" placeholder="Ex: 1" autocomplete="off" required>
                    </div>

                    <button type="submit" class="btn-salvar">Cadastrar cor</button>
                </form>

            </section>

            <section class="lista-tipos">

                <div class="lista-header">
                    <h2>Cores cadastradas</h2>
                    <span>{{ $cores->count() }} cor(es)</span>
                </div>

                @if($cores->count() > 0)

                    <div class="table-responsive">
                        <table>
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Estoque</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                @foreach($cores as $cor)
                                    <tr>
                                        <td>{{ $cor->nome }}</td>
                                        <td>{{ $cor->estoque }}</td>
                                        <td>
                                            @if ($cor->estoque >= 1)
                                                <span class="tipo-badge sim">Disponível</span>
                                            @else
                                                <span class="tipo-badge nao">Indisponível</span>
                                            @endif
                                        </td>
                                        <td>
                                            <div class="acoes">
                                                <a href="{{ route('admin.cores.edit', $cor->getKey()) }}" class="btn-editar">
                                                    <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg> Editar
                                                </a>

                                                <form action="{{ route('admin.cores.destroy', $cor->getKey()) }}" method="POST">
                                                    @csrf
                                                    @method('DELETE')
                                                    <button type="submit" class="btn-excluir" onclick="return confirm('Deseja realmente excluir esta cor?')">
                                                        <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Excluir
                                                    </button>
                                                </form>
                                            </div>
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>

                @else

                    <div class="nenhum-tipo">
                        <p>Nenhuma cor cadastrada ainda.</p>
                    </div>

                @endif

            </section>

        </main>

    </div>

</div>

@endsection
