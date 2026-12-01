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
                <span class="breadcrumb-admin">Painel > Procedimentos > <strong>Editar serviço</strong></span>
                <h1>Editar serviço</h1>
                <p>Altere as informações deste procedimento.</p>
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

                <h2>Dados do serviço</h2>

                <form
        action="{{ route(
            'admin.procedimentos.update',
            $procedimento->getKey()
        ) }}"
        method="POST"
    >

        @csrf

        @method('PUT')


        <div class="adm-campo">

            <label for="nome">
                Nome
            </label>

            <input
                type="text"
                name="nome"
                id="nome"
                value="{{ old(
                    'nome',
                    $procedimento->nome
                ) }}"
                required
                autocomplete="off"
            >

        </div>


        <div class="adm-campo">

            <label for="descricao">
                Descrição
            </label>

            <textarea
                name="descricao"
                id="descricao"
                required
                autocomplete="off"
            >{{ old(
                'descricao',
                $procedimento->descricao
            ) }}
            </textarea>

        </div>


        <div class="adm-campo">

            <label for="preco">
                Preço
            </label>

            <input
                type="number"
                name="preco"
                id="preco"
                step="0.01"
                min="0"
                value="{{ old(
                    'preco',
                    $procedimento->preco
                ) }}"
                required
            >

        </div>

        <div class="adm-campo">

            <label for="tipo_id">
                Tipo
            </label>

            @php
                        $listaTipos = $tipos ?? (isset($tipo) ? collect([$tipo]) : collect());
                        $tipoAtual = old('tipo_id', $procedimento->tipo_id);
                    @endphp

                    <select name="tipo_id" id="tipo_id" required>
                        <option value="" disabled {{ $tipoAtual ? '' : 'selected' }}>Selecione o tipo</option>

                        @foreach($listaTipos as $t)
                            <option
                                value="{{ $t->tipo_id }}"
                                data-colorivel="{{ ($t->colorivel ?? $t->is_colorivel ?? false) ? '1' : '0' }}"
                                {{ $tipoAtual == $t->tipo_id ? 'selected' : '' }}
                            >
                                {{ $t->nome }}
                            </option>
                        @endforeach
                    </select>

        </div>


        <div class="adm-acoes">
            <button type="submit" class="adm-btn">Salvar alterações</button>
            <a href="{{ route('admin.procedimentos.index') }}" class="adm-btn-claro">Voltar</a>
        </div>

    </form>

            </section>

        </main>

    </div>

</div>

@endsection
