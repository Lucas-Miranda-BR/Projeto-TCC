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
                <span class="breadcrumb-admin">Painel > Agendamentos > <strong>Reagendar</strong></span>
                <h1>Reagendar horário</h1>
                <p>Ajuste a data ou o horário deste atendimento.</p>
            </div>

            @if(session('success'))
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

                <h2>Detalhes do agendamento</h2>
                <p class="adm-card-sub">O cliente será notificado automaticamente da mudança.</p>

                <form action="{{ route('admin.agendamentos.update', $agendamento->agendamento_id) }}" method="POST">
                    @csrf
                    @method('PUT')

                    <div class="adm-linha">
                        <div class="adm-campo">
                            <label>Cliente</label>
                            <input type="text" value="{{ $agendamento->clientes->nome ?? 'Cliente não encontrado' }}" readonly>
                        </div>

                        <div class="adm-campo">
                            <label>Procedimento</label>
                            <input type="text" value="{{ $agendamento->procedimentos->nome ?? 'Serviço não encontrado' }}" readonly>
                        </div>
                    </div>

                    <div class="adm-linha">
                        <div class="adm-campo">
                            <label for="data">Nova data</label>
                            <input
                                type="date"
                                name="data"
                                id="data"
                                value="{{ old('data', $agendamento->data) }}"
                                min="{{ now()->format('Y-m-d') }}"
                                required
                            >
                        </div>

                        <div class="adm-campo">
                            <label for="hora">Novo horário</label>
                            <select name="hora" id="hora" required>
                                <option value="">Selecione...</option>
                                @php
                                    $horarios = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
                                @endphp

                                @foreach($horarios as $h)
                                    <option value="{{ $h }}" {{ old('hora', $agendamento->hora) == $h ? 'selected' : '' }}>
                                        {{ $h }}
                                    </option>
                                @endforeach
                            </select>
                        </div>
                    </div>

                    <div class="adm-acoes">
                        <button type="submit" class="adm-btn">Salvar alteração</button>
                        <a href="{{ route('admin.agendamentos') }}" class="adm-btn-claro">Cancelar</a>
                    </div>

                </form>

            </section>

        </main>

    </div>

</div>

@endsection
