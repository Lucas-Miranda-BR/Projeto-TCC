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

        <main class="adm-pagina">

            <div class="adm-cabecalho">
                <span class="breadcrumb-admin">Painel > Produtos > <strong>Editar categoria</strong></span>
                <h1>Editar categoria</h1>
                <p>Altere o nome desta categoria.</p>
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

            <section class="adm-card">

                <h2>Dados da categoria</h2>
                <p class="adm-card-sub">O novo nome aparece em todos os produtos desta categoria.</p>

                <form action="{{ route('admin.categorias.update', $categoria->getKey()) }}" method="POST">
                    @csrf
                    @method('PUT')

                    <div class="adm-campo">
                        <label for="nome">Nome</label>
                        <input type="text" name="nome" id="nome" value="{{ old('nome', $categoria->nome) }}" required>
                    </div>

                    <div class="adm-acoes">
                        <button type="submit" class="adm-btn">Salvar alterações</button>
                        <a href="{{ route('admin.produtos.index') }}" class="adm-btn-claro">Voltar</a>
                    </div>
                </form>

            </section>

        </main>

    </div>

</div>

@endsection

