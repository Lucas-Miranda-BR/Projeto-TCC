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
                <span class="breadcrumb-admin">Painel > Cores > <strong>Editar cor</strong></span>
                <h1>Editar cor</h1>
                <p>Altere o nome ou o estoque desta cor.</p>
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

                <h2>Dados da cor</h2>
                <p class="adm-card-sub">As alterações valem para os agendamentos e produtos que usam esta cor.</p>

                <form action="{{ route('admin.cores.update', $cor->getKey()) }}" method="POST">
                    @csrf
                    @method('PUT')

                    <div class="adm-campo">
                        <label for="nome">Nome</label>
                        <input type="text" name="nome" id="nome" value="{{ old('nome', $cor->nome) }}" autocomplete="off" required>
                    </div>

                    <div class="adm-campo">
                        <label for="estoque">Estoque</label>
                        <input type="number" name="estoque" id="estoque" value="{{ old('estoque') }}" placeholder="Ex: 20" required>
                    </div>

                    <div class="adm-acoes">
                        <button type="submit" class="adm-btn">Salvar alterações</button>
                        <a href="{{ route('admin.cores.index') }}" class="adm-btn-claro">Voltar</a>
                    </div>
                </form>

            </section>

        </main>

    </div>

</div>

@endsection
