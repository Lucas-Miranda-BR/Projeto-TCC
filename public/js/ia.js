// Integração de interface e simulação local.

var inputFoto   = document.getElementById('imagem_prompt');
var areaUpload  = document.getElementById('uploadArea');
var previewBox  = document.getElementById('previewContainer');
var previewImg  = document.getElementById('previewImagem');
var resultado   = document.getElementById('resultado');
var iaPage      = document.querySelector('.ia-page');

var imagemDepois  = document.getElementById('imagemDepois');
var placeholderIa = document.getElementById('placeholderIa');
var btnAnexar     = document.getElementById('btnAnexarAgendamento');
var btnGerar      = document.getElementById('btnGerar');

var dropdown = document.getElementById('dropdownProcedimento');
var gatilho  = dropdown ? dropdown.querySelector('.dropdown-trigger') : null;
var opcoes   = dropdown ? dropdown.querySelectorAll('.dropdown-option') : [];

var grupoCor   = document.getElementById('grupo-cor');
var listaCores = document.getElementById('listaCores');
var selectCor  = document.getElementById('cor_id');

var imagemGeradaIdAtual = null;

/* --------------------------------------------------------
   Estado inicial: grupo de cores SEMPRE escondido até o
   usuário escolher um procedimento colorível.
   -------------------------------------------------------- */
function esconderCores() {
    if (grupoCor) {
        grupoCor.hidden = true;
        grupoCor.style.display = 'none';
    }
    if (selectCor) {
        selectCor.value = '';
        selectCor.disabled = true;
    }
    if (listaCores) {
        listaCores.querySelectorAll('.option-color').forEach(function (c) {
            c.classList.remove('selected');
            c.setAttribute('aria-selected', 'false');
        });
    }
}

function mostrarCores() {
    if (grupoCor) {
        grupoCor.hidden = false;
        grupoCor.style.display = '';
    }
    if (selectCor) {
        selectCor.value = '';
        selectCor.disabled = false;
    }
    if (listaCores) {
        listaCores.querySelectorAll('.option-color').forEach(function (c) {
            c.classList.remove('selected');
            c.setAttribute('aria-selected', 'false');
        });
    }
}

esconderCores();

/* --------------------------------------------------------
   Link do agendamento
   -------------------------------------------------------- */
function atualizarLinkAgendamento() {
    if (!btnAnexar) return;

    var baseUrl = btnAnexar.dataset.baseUrl || btnAnexar.href.split('?')[0];
    var params  = new URLSearchParams();
    var procId  = document.getElementById('procedimento_id').value;

    if (imagemGeradaIdAtual) params.set('imagem_gerada_id', imagemGeradaIdAtual);
    if (procId)              params.set('procedimento_id', procId);

    var query = params.toString();
    btnAnexar.href = query ? baseUrl + '?' + query : baseUrl;
}

function resetarPreviewDepois() {
    imagemGeradaIdAtual = null;
    if (imagemDepois) {
        imagemDepois.src = '';
        imagemDepois.style.display = 'none';
    }
    if (placeholderIa) placeholderIa.style.display = '';
    atualizarLinkAgendamento();
}

/* --------------------------------------------------------
   Upload da foto
   -------------------------------------------------------- */
if (inputFoto) {
    inputFoto.addEventListener('change', function () {
        var arquivo = inputFoto.files[0];
        if (!arquivo) return;

        previewImg.src = URL.createObjectURL(arquivo);
        previewBox.classList.add('active');
        areaUpload.style.display = 'none';
        resetarPreviewDepois();
    });
}

var btnRemover = document.getElementById('removerImagem');
if (btnRemover) {
    btnRemover.addEventListener('click', function () {
        inputFoto.value = '';
        previewImg.src = '';
        previewBox.classList.remove('active');
        areaUpload.style.display = '';

        resultado.classList.remove('active');
        if (iaPage) iaPage.classList.remove('has-result');
        resetarPreviewDepois();
    });
}

/* --------------------------------------------------------
   Dropdown do procedimento
   -------------------------------------------------------- */
function fecharDropdown() {
    if (!dropdown || !gatilho) return;
    dropdown.classList.remove('open');
    gatilho.setAttribute('aria-expanded', 'false');
}

if (dropdown && gatilho) {
    gatilho.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var aberto = dropdown.classList.toggle('open');
        gatilho.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
        if (!dropdown.contains(e.target)) fecharDropdown();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') fecharDropdown();
    });
}

opcoes.forEach(function (opcao) {
    opcao.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        opcoes.forEach(function (o) {
            o.classList.remove('selected');
            o.setAttribute('aria-selected', 'false');
        });

        opcao.classList.add('selected');
        opcao.setAttribute('aria-selected', 'true');

        document.getElementById('procedimento_id').value = opcao.dataset.value;
        document.getElementById('procedimentoSelecionado').textContent = opcao.textContent.trim();
        gatilho.classList.add('selected');

        esconderCores();

        var usaCor = opcao.dataset.usaCor === '1';
        if (usaCor) mostrarCores();

        atualizarLinkAgendamento();
        fecharDropdown();
    });
});

/* --------------------------------------------------------
   Seleção opcional do visual / cor
   (clicar na opção já selecionada desmarca e deixa em branco)
   -------------------------------------------------------- */
if (listaCores) {
    listaCores.querySelectorAll('.option-color').forEach(function (cor) {
        cor.addEventListener('click', function () {
            var jaSelecionada = cor.classList.contains('selected');

            listaCores.querySelectorAll('.option-color').forEach(function (c) {
                c.classList.remove('selected');
                c.setAttribute('aria-selected', 'false');
            });

            if (jaSelecionada) {
                if (selectCor) selectCor.value = '';
                return;
            }

            cor.classList.add('selected');
            cor.setAttribute('aria-selected', 'true');

            if (selectCor) selectCor.value = cor.dataset.value || '';
        });
    });
}

/* --------------------------------------------------------
   Submit → envia ao backend e mostra o resultado
   -------------------------------------------------------- */
var formIa = document.querySelector('.ia-form');
if (formIa) {
    formIa.addEventListener('submit', async function (evento) {
        evento.preventDefault();

        if (!inputFoto.files[0]) {
            inputFoto.click();
            return;
        }

        if (grupoCor && grupoCor.style.display !== 'none' && listaCores && selectCor) {
            var corSelecionada = listaCores.querySelector('.option-color.selected');
            selectCor.value = corSelecionada ? (corSelecionada.dataset.value || '') : '';
        } else if (selectCor) {
            selectCor.value = '';
        }

        var formData = new FormData(formIa);
        if (btnGerar) btnGerar.disabled = true;

        try {
            var response = await fetch(formIa.action, {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json'
                },
                body: formData
            });

            var data = await response.json();

            if (!response.ok || !data.success) {
                var msg = data.errors
                    ? Object.values(data.errors).flat().join('\n')
                    : (data.message || 'Erro ao processar a simulação.');
                alert(msg);
                return;
            }

            imagemGeradaIdAtual = data.imagem_gerada_id;
            atualizarLinkAgendamento();

            document.getElementById('imagemAntes').src = previewImg.src;

            if (imagemDepois && data.imagem_gerada_url) {
                imagemDepois.src = data.imagem_gerada_url;
                imagemDepois.style.display = 'block';
                if (placeholderIa) placeholderIa.style.display = 'none';
            }

            resultado.classList.add('active');
            if (iaPage) iaPage.classList.add('has-result');
        } catch (err) {
            alert('Falha na comunicação com o servidor.');
        } finally {
            if (btnGerar) btnGerar.disabled = false;
        }
    });
}

/* --------------------------------------------------------
   Nova simulação
   -------------------------------------------------------- */
var btnNova = document.getElementById('btnNova');
if (btnNova) {
    btnNova.addEventListener('click', function () {
        resultado.classList.remove('active');
        if (iaPage) iaPage.classList.remove('has-result');
        resetarPreviewDepois();
    });
}