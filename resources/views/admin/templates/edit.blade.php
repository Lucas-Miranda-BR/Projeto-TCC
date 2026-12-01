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
                <span class="breadcrumb-admin">Painel > Notificações > Templates > <strong>Editar</strong></span>
                <h1>Editar template</h1>
                <p>Mensagem enviada automaticamente quando ocorre: <strong>{{ $template->tipo }}</strong></p>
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

                <h2>Texto da notificação</h2>
                <p class="adm-card-sub">Esse texto é enviado ao cliente sem nenhuma alteração além dos dados entre chaves.</p>

                <div class="adm-aviso">
                    <span><strong>Atenção:</strong> não altere as palavras entre chaves, como <code>{data}</code>, <code>{hora}</code> e <code>{nome}</code>. O sistema as substitui automaticamente.</span>
                </div>

                <form action="{{ route('admin.templates.update', $template->template_notificacao_id) }}" method="POST">
                    @csrf
                    @method('PUT')

                    <div class="adm-campo">
                        <label for="titulo">Título da notificação</label>
                        <input type="text" name="titulo" id="titulo" autocomplete="off" value="{{ old('titulo', $template->titulo) }}" required>
                    </div>

                    <div class="adm-campo">
                        <label for="conteudo">Conteúdo da mensagem</label>
                        <textarea name="conteudo" id="conteudo" rows="6" autocomplete="off" required>{{ old('conteudo', $template->conteudo) }}</textarea>
                    </div>

                    <div class="adm-acoes">
                        <button type="submit" class="adm-btn">Salvar alterações</button>
                        <a href="{{ route('admin.templates.index') }}" class="adm-btn-claro">Voltar</a>
                    </div>
                </form>

            </section>

        </main>

    </div>

</div>

@endsection

