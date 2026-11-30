@extends('layouts.app')

@push('css')
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Montserrat:wght@500;600&family=Open+Sans:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/servicos.css') }}">
@endpush

@section('content')

    @include('components.navbar')

    @php
        /*
         * Cards do carrossel: as imagens vêm de public/images/.
         * Para trocar uma foto, texto ou preço, edite só esta lista.
         * 'preco' => null mostra "Consulte no agendamento".
         */
        $tomsCards = ['vinho', 'rose', 'areia'];

        $lista = [
            [
                'nome'  => 'Corte de cabelo',
                'desc'  => 'Corte personalizado para o seu tipo de cabelo e formato de rosto.',
                'itens' => ['Feminino', 'Masculino', 'Infantil'],
                'preco' => null,
                'foto'  => 'mulher-cortando-o-cabelo-no-salao-de-beleza_23-2149167396.jpg',
            ],
            [
                'nome'  => 'Manicure e pedicure',
                'desc'  => 'Mãos e pés cuidados no mesmo horário, com esmaltação.',
                'itens' => ['Manicure', 'Pedicure', 'Esmaltação'],
                'preco' => null,
                'foto'  => 'manicure.png',
            ],
            [
                'nome'  => 'Depilação',
                'desc'  => 'Pele lisa por mais tempo, com cera de qualidade e cuidado.',
                'itens' => ['Pernas', 'Axilas', 'Virilha'],
                'preco' => null,
                'foto'  => 'depilacao.png',
            ],
            [
                'nome'  => 'Limpeza de pele',
                'desc'  => 'Remove impurezas e deixa a pele renovada, macia e com viço.',
                'itens' => ['Profunda', 'Hidratação', 'Peeling'],
                'preco' => null,
                'foto'  => 'limpeza_de_pele.webp',
            ],
            [
                'nome'  => 'Química no cabelo',
                'desc'  => 'Coloração, mechas e progressiva com acabamento impecável.',
                'itens' => ['Coloração', 'Mechas', 'Progressiva'],
                'preco' => null,
                'foto'  => 'quimico_cabelo.png',
            ],
            [
                'nome'  => 'Massagem',
                'desc'  => 'Relaxe, alivie a tensão e cuide do corpo e da mente.',
                'itens' => ['Relaxante', 'Modeladora', 'Costas'],
                'preco' => null,
                'foto'  => 'massagem.png',
            ],
        ];

        $categorias = [];

        foreach ($lista as $i => $c) {
            $categorias[] = [
                'nome'  => $c['nome'],
                'icone' => 'bi-stars',
                'tom'   => $tomsCards[$i % 3],
                'desc'  => $c['desc'],
                'itens' => $c['itens'],
                'mais'  => 0,
                'preco' => $c['preco'] !== null ? 'R$ '.number_format((float) $c['preco'], 2, ',', '.') : null,
                'foto'  => file_exists(public_path('images/'.$c['foto'])) ? $c['foto'] : null,
            ];
        }
    @endphp

    <main class="sv-pagina">

        {{-- ================= BANNER (igual ao da página de produtos) ================= --}}
        <section class="sv-banner">
            <div class="sv-miolo sv-banner-grade">

                <div class="sv-banner-texto">

                    <h1>Nossos serviços</h1>

                    <p>Cabelo, unhas, pele e bem-estar em um só lugar, com excelência, cuidado e autoestima.</p>

                    <div class="sv-banner-acoes">
                        <a href="{{ route('agendamento.agendar') }}" class="sv-btn sv-btn-vinho">Agendar agora</a>
                        <a href="{{ route('site.produtos') }}" class="sv-btn sv-btn-borda">Confira nossos produtos</a>
                    </div>
                </div>

                <div class="sv-banner-foto">
                    <img src="{{ asset('images/servicos-banner.png') }}" alt="Cliente de costas mostrando o cabelo feito no salão">
                </div>

            </div>
        </section>

        {{-- ================= CARROSSEL ================= --}}
        <section class="sv-carrossel-secao" aria-labelledby="sv-titulo-categorias">
            <div class="sv-miolo">

                <header class="sv-secao-topo">
                    <div>
                        <span class="sv-sobretitulo">O que oferecemos</span>
                        <h2 id="sv-titulo-categorias">Escolha uma categoria</h2>
                    </div>
                </header>

            </div>

            <div class="sv-carrossel" id="sv-carrossel">
                @if(count($categorias))
                <button type="button" class="sv-seta" id="sv-anterior" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
                <div class="sv-palco" id="sv-trilho" tabindex="0" aria-roledescription="carrossel" aria-label="Categorias de serviços (arraste ou use as setas)">
                    <div class="sv-faixa" id="sv-faixa">

                    @foreach($categorias as $i => $c)
                        <article class="sv-card sv-tom-{{ $c['tom'] }}" data-indice="{{ $i }}">

                            <div class="sv-card-midia">
                                @if($c['foto'])
                                    <img src="{{ asset('images/'.$c['foto']) }}" alt="{{ $c['nome'] }}" draggable="false">
                                @else
                                    <div class="sv-card-icone"><i class="bi {{ $c['icone'] }}"></i></div>
                                @endif
                            </div>

                            <span class="sv-card-numero">{{ str_pad($i + 1, 2, '0', STR_PAD_LEFT) }}</span>

                            <div class="sv-card-info">
                                <h3>{{ $c['nome'] }}</h3>
                                @if($c['desc'])<p>{{ $c['desc'] }}</p>@endif

                                @if(count($c['itens']))
                                    <ul class="sv-chips">
                                        @foreach($c['itens'] as $item)
                                            <li>{{ $item }}</li>
                                        @endforeach
                                        @if($c['mais'] > 0)<li>+{{ $c['mais'] }}</li>@endif
                                    </ul>
                                @endif

                                <div class="sv-card-rodape">
                                    <div class="sv-card-preco">
                                        @if($c['preco'])
                                            <small>A partir de</small>
                                            <strong>{{ $c['preco'] }}</strong>
                                        @else
                                            <small>Valores</small>
                                            <strong class="sv-sem-preco">Consulte no agendamento</strong>
                                        @endif
                                    </div>

                                    <a href="{{ route('agendamento.agendar') }}" class="sv-card-ir">
                                        Agendar <i class="bi bi-arrow-right"></i>
                                    </a>
                                </div>
                            </div>

                        </article>
                    @endforeach

                    </div>
                </div>
                <button type="button" class="sv-seta" id="sv-proximo" aria-label="Próximo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>

                <div class="sv-controles">
                    <div class="sv-pontos" id="sv-pontos" role="tablist" aria-label="Posição no carrossel"></div>
                </div>
                @endif
            </div>
        </section>


        {{-- ================= COMO AGENDAR ================= --}}
        <section class="sv-passos-secao">
            <div class="sv-miolo">

                <header class="sv-secao-centro">
                    <span class="sv-sobretitulo">Simples assim</span>
                    <h2>Como agendar</h2>
                </header>

                <ol class="sv-passos">
                    <li>
                        <span class="sv-passo-num">1</span>
                        <h3>Escolha o serviço</h3>
                        <p>Veja as categorias e decida o que combina com você.</p>
                    </li>
                    <li>
                        <span class="sv-passo-num">2</span>
                        <h3>Marque seu horário</h3>
                        <p>Selecione o dia e o horário disponíveis na agenda do salão.</p>
                    </li>
                    <li>
                        <span class="sv-passo-num">3</span>
                        <h3>Aproveite o momento</h3>
                        <p>É só chegar e se cuidar. O resto fica com a gente.</p>
                    </li>
                </ol>

            </div>
        </section>


        {{-- ================= CTA: SIMULAR O LOOK ================= --}}
        <section class="sv-miolo">
            <div class="sv-cta">
                <div class="sv-cta-brilhos" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" fill="currentColor"/></svg><svg viewBox="0 0 24 24"><path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" fill="currentColor"/></svg><svg viewBox="0 0 24 24"><path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" fill="currentColor"/></svg><svg viewBox="0 0 24 24"><path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" fill="currentColor"/></svg>
                </div>
                <div class="sv-cta-estrela" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" fill="currentColor"/>
                        <path class="peq" d="M19.5 1c.2 2 1.6 3.4 3.5 3.5-1.9.2-3.3 1.6-3.5 3.5-.2-1.9-1.6-3.3-3.5-3.5 1.9-.1 3.3-1.5 3.5-3.5Z" fill="currentColor" transform="translate(1 -1)"/>
                        <path class="peq peq2" d="M4.5 16c.2 1.6 1.4 2.8 3 3-1.6.2-2.8 1.4-3 3-.2-1.6-1.4-2.8-3-3 1.6-.2 2.8-1.4 3-3Z" fill="currentColor" transform="translate(-1 1)"/>
                    </svg>
                </div>
                <span class="sv-sobretitulo sv-sobretitulo-claro">Em dúvida sobre o visual?</span>
                <h2>Simule seu corte, cor ou unha</h2>
                <p>Experimente com nossa IA e depois marque o seu horário.</p>

                <div class="sv-banner-acoes sv-cta-acoes">
                    <a href="{{ route('site.ia') }}" class="sv-btn sv-btn-claro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" fill="currentColor"/></svg>Simular meu look</a>
                    <a href="{{ route('agendamento.agendar') }}" class="sv-btn sv-btn-contorno">Agendar agora</a>
                </div>
            </div>
        </section>

    </main>

    @include('components.footer')

    <script src="{{ asset('js/servicos.js') }}"></script>

@endsection