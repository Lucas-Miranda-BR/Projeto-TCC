{{-- Janela de erro estilizada: aparece sozinha quando a página volta com
     session('error') ou com erros de validação. Uso: @include('components.admin.erro-modal')
     Mensagens técnicas do banco (SQLSTATE...) são traduzidas para texto simples. --}}
@php
    $mensagensErro = [];

    $campos = [
        'preco' => 'preço', 'estoque' => 'estoque', 'nome' => 'nome', 'descricao' => 'descrição',
        'valor' => 'valor', 'foto' => 'foto', 'cpf' => 'CPF', 'telefone' => 'telefone', 'email' => 'e-mail',
    ];

    $traduzir = function ($texto) use ($campos) {
        $texto = trim((string) $texto);

        if (stripos($texto, 'SQLSTATE') === false && stripos($texto, 'SQL:') === false) {
            return $texto;
        }

        // frase inicial (ex.: "Ocorreu um erro ao cadastrar o produto")
        $inicio = trim(strstr($texto, 'SQLSTATE', true) ?: '', " :\n");
        $inicio = $inicio !== '' ? rtrim($inicio, '.') . '.' : 'Ocorreu um erro ao salvar os dados.';

        preg_match("/column '([^']+)'/i", $texto, $c);
        $campo = $c[1] ?? null;
        $campo = $campo ? ($campos[strtolower($campo)] ?? str_replace('_', ' ', $campo)) : null;

        if (stripos($texto, 'out of range') !== false || stripos($texto, '1264') !== false) {
            $detalhe = $campo
                ? 'O valor informado para ' . $campo . ' é alto demais. Digite um número menor.'
                : 'Um dos valores informados é alto demais. Digite um número menor.';
        } elseif (stripos($texto, 'Duplicate entry') !== false || stripos($texto, '1062') !== false) {
            $detalhe = 'Já existe um registro com esse nome ou valor. Use outro.';
        } elseif (stripos($texto, 'Data too long') !== false || stripos($texto, '1406') !== false) {
            $detalhe = $campo
                ? 'O texto informado em ' . $campo . ' é longo demais. Digite um texto menor.'
                : 'Um dos textos informados é longo demais. Digite um texto menor.';
        } elseif (stripos($texto, 'cannot be null') !== false || stripos($texto, "doesn't have a default") !== false || stripos($texto, '1048') !== false || stripos($texto, '1364') !== false) {
            $detalhe = 'Preencha todos os campos obrigatórios.';
        } elseif (stripos($texto, 'foreign key') !== false || stripos($texto, '1451') !== false) {
            $detalhe = 'Este item está em uso em outro cadastro e não pode ser removido.';
        } elseif (stripos($texto, '1452') !== false) {
            $detalhe = 'O item relacionado escolhido não existe. Selecione outro.';
        } elseif (stripos($texto, 'Incorrect') !== false && stripos($texto, 'value') !== false) {
            $detalhe = 'Um dos valores informados não é válido. Confira os campos e tente de novo.';
        } else {
            $detalhe = 'Confira os dados informados e tente novamente.';
        }

        return $inicio . ' ' . $detalhe;
    };

    if (session('error')) {
        $mensagensErro[] = $traduzir(session('error'));
    }

    foreach ($errors->all() as $erroItem) {
        $mensagensErro[] = $traduzir($erroItem);
    }
@endphp

@if(count($mensagensErro))

    <div class="adm-modal-fundo" id="adm-erro-modal" role="alertdialog" aria-modal="true" aria-labelledby="adm-erro-titulo">

        <div class="adm-modal">

            <span class="adm-modal-icone">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>
            </span>

            <h2 id="adm-erro-titulo">Não foi possível concluir</h2>

            <div class="adm-modal-texto">
                @foreach($mensagensErro as $mensagem)
                    <p>{{ $mensagem }}</p>
                @endforeach
            </div>

            <button type="button" class="adm-btn" data-fechar-modal>Entendi</button>

        </div>

    </div>

@endif
