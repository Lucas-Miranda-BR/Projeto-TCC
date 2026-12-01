@extends('layouts.app')

@push('css')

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
                    <strong>Tipos</strong>
                </span>

                <h1>
                    Gerenciar tipos
                </h1>

                <p>
                    Cadastre, edite ou remova os tipos disponíveis.
                </p>

            </div>


            @if(session('success'))

                <div class="alert-success">

                    {{ session('success') }}

                </div>

            @endif

            @if(session('error'))
                <div class="alert-errors">
                    {{ session('error') }}
                </div>
            @endif

            @if($errors->any())

                <div class="alert-errors">

                    <ul>

                        @foreach($errors->all() as $error)

                            <li>
                                {{ $error }}
                            </li>

                        @endforeach

                    </ul>

                </div>

            @endif


            <section class="novo-tipo">

                <h2>
                    Novo tipo
                </h2>


                <form
                    action="{{ route('admin.tipos.store') }}"
                    method="POST" class="form-linha">

                    @csrf


                    <div class="form-group">

                        <label for="nome">
                            Nome do tipo
                        </label>

                        <input
                            type="text"
                            name="nome"
                            id="nome"
                            value="{{ old('nome') }}"
                            placeholder="Ex: Corte"
                            required
                            autocomplete="off"
                        >

                        <label for="is_colorivel">
                            Permite coloração
                        </label>

                        <select
                            name="is_colorivel"
                            id="is_colorivel"
                            required
                        >
                            <option value="0" {{ old('is_colorivel') == '0' ? 'selected' : '' }}>Não</option>
                            <option value="1" {{ old('is_colorivel') == '1' ? 'selected' : '' }}>Sim</option>
                        </select>

                    </div>

                    <button
                        type="submit"
                        class="btn-salvar"
                    >

                        Cadastrar tipo

                    </button>

                </form>

            </section>


            <section class="lista-tipos">

                <div class="lista-header">

                    <h2>
                        Tipos Cadastrados
                    </h2>

                    <span>
                        {{ $tipos->count() }}
                        tipo(s)
                    </span>

                </div>


                @if($tipos->count() > 0)

                    <div class="table-responsive">

                        <table>

                            <thead>

                                <tr>
                                    <th>Tipo</th>
                                    <th>Permite coloração</th>
                                    <th>Ações</th>
                                </tr>

                            </thead>


                            <tbody>

                                @foreach($tipos as $tipo)

                                    <tr>

                                        <td>
                                            {{ $tipo->nome}}
                                        </td>

                                        <td>
                                            @if ($tipo->is_colorivel == 1)
                                                <span class="tipo-badge sim">Sim</span>
                                            @else
                                                <span class="tipo-badge nao">Não</span>
                                            @endif
                                        </td>

                                        <td>

                                            <div class="acoes">

                                                <a
                                                    href="{{ route(
                                                        'admin.tipos.edit',
                                                        $tipo->getKey()
                                                    ) }}"
                                                    class="btn-editar"
                                                >

                                                    <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg> Editar

                                                </a>


                                                <form
                                                    action="{{ route(
                                                        'admin.tipos.destroy',
                                                        $tipo->getKey()
                                                    ) }}"
                                                    method="POST"
                                                >

                                                    @csrf

                                                    @method('DELETE')


                                                    <button
                                                        type="submit"
                                                        class="btn-excluir"
                                                        onclick="return confirm('Deseja realmente excluir este tipo?')"
                                                    >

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

                        <p>
                            Nenhum tipo cadastrado ainda.
                        </p>

                    </div>

                @endif

            </section>

        </main>

    </div>

</div>

@endsection

