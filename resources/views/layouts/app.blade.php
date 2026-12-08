<!DOCTYPE html>
<html lang="pt-BR">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>Salão Sempre Diva</title>

    <link rel="shortcut icon" href="{{ asset('images/borboleta-sn.png') }}" type="image/x-icon">

    <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
    >

    <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin
    >

    <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap"
        rel="stylesheet"
    >

    <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
    >

    <link
        rel="stylesheet"
        href="{{ asset('css/global.css') }}"
    >

    @stack('css')

    <link
        rel="stylesheet"
        href="{{ asset('css/publico-base.css') }}"
    >

    <link
        rel="stylesheet"
        href="{{ asset('css/acessibilidade.css') }}"
    >
    @stack('styles')

</head>

<body>

    @yield('content')

    <script src="{{ asset('js/navbar-mobile.js') }}" defer></script>
    @stack('scripts')

</body>

</html>