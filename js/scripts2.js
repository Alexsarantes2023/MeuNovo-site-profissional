(function () {
    let btnNext = document.querySelector('.next2')
    let btnBack = document.querySelector('.back2')

    let container2 = document.querySelector('.container2')
    let list2 = document.querySelector('.container2 .list2')
    let thumb = document.querySelector('.container2 .thumb')

    // Tempo de cada troca automatica do carrossel de "Beneficios"
    const INTERVALO_AUTOPLAY = 6000;
    let autoplayId = null;

    function iniciarAutoplay() {
        pararAutoplay();
        autoplayId = setInterval(() => moveItemsOnClick('next2'), INTERVALO_AUTOPLAY);
    }

    function pararAutoplay() {
        if (autoplayId !== null) {
            clearInterval(autoplayId);
            autoplayId = null;
        }
    }

    // Clique manual reinicia a contagem para nao trocar duas vezes seguidas
    btnNext.onclick = () => {
        moveItemsOnClick('next2');
        iniciarAutoplay();
    };
    btnBack.onclick = () => {
        moveItemsOnClick('back2');
        iniciarAutoplay();
    };


    function moveItemsOnClick(type) {
        let listItems = document.querySelectorAll('.list2 .list-item')
        let thumbItems = document.querySelectorAll('.thumb .thumb-item')


        if (type === 'next2') {
            list2.appendChild(listItems[0])
            thumb.appendChild(thumbItems[0])
            container2.classList.add('next2')
        } else {
            list2.prepend(listItems[listItems.length - 1])
            thumb.prepend(thumbItems[thumbItems.length - 1])
            container2.classList.add('back2')
        }

        setTimeout(() => {
            container2.classList.remove('next2')
            container2.classList.remove('back2')
        }, 3000);

        ajustarThumbMobile();
        observarConteudo();
    }

    // No mobile a secao ocupa 100vh e os quadros ficavam presos no rodape,
    // deixando um vazio grande depois do texto. Aqui os quadros passam a
    // encostar logo abaixo do texto/botao do slide visivel.
    function ajustarThumbMobile() {
        if (!thumb || !container2) return;

        const mobile = window.matchMedia('(max-width: 710px)').matches;

        // volta ao 100vh para medir com a folga original
        container2.style.height = '';

        if (!mobile) {
            thumb.style.top = '';
            thumb.style.bottom = '';
            thumb.style.transform = '';
            return;
        }

        // Usa o slide MAIS ALTO (o Red Team tem o texto maior). Assim a faixa
        // nunca cobre o botao de nenhum slide e nao fica pulando de posicao.
        const slides = document.querySelectorAll('.list2 .list-item');
        let fimDoTexto = 0;

        slides.forEach(function (slide) {
            const conteudo = slide.querySelector('.content2');
            if (!conteudo) return;
            const fim = conteudo.offsetTop + conteudo.offsetHeight;
            if (fim > fimDoTexto) fimDoTexto = fim;
        });

        if (!fimDoTexto) return;

        const caixa = container2.getBoundingClientRect();
        const alturaQuadros = thumb.offsetHeight || 165;
        const espacoLivre = caixa.height - fimDoTexto - 24;

        const escala = Math.max(0.65, Math.min(1, espacoLivre / alturaQuadros));
        const topo = Math.max(Math.round(fimDoTexto + 16), 0);

        thumb.style.bottom = 'auto';
        thumb.style.top = topo + 'px';
        thumb.style.transformOrigin = 'left top';
        thumb.style.transform = escala < 1 ? 'scale(' + escala.toFixed(3) + ')' : '';

        // Encurta a secao para o espaco vazio embaixo dos quadros desaparecer.
        const alturaFinal = Math.round(topo + alturaQuadros * escala + 20);
        container2.style.height = Math.max(alturaFinal, 360) + 'px';
    }

    // Encurta a secao e mantem a faixa logo abaixo do texto, mesmo quando o
    // texto reflowa depois (fonte, giro de tela, tela estreita).
    let reajusteAgendado = false;
    let observadorConteudo = null;

    function agendarAjuste() {
        if (reajusteAgendado) return;
        reajusteAgendado = true;
        requestAnimationFrame(function () {
            reajusteAgendado = false;
            ajustarThumbMobile();
        });
    }

    function observarConteudo() {
        if (!('ResizeObserver' in window)) return;

        const conteudos = document.querySelectorAll('.list2 .list-item .content2');
        if (!conteudos.length) return;

        if (observadorConteudo) observadorConteudo.disconnect();
        observadorConteudo = new ResizeObserver(agendarAjuste);
        conteudos.forEach(function (conteudo) {
            observadorConteudo.observe(conteudo);
        });
    }

    window.addEventListener('load', ajustarThumbMobile);
    window.addEventListener('resize', ajustarThumbMobile);
    window.addEventListener('orientationchange', agendarAjuste);

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(agendarAjuste);
    }

    [400, 1000, 2000].forEach(function (atraso) {
        setTimeout(agendarAjuste, atraso);
    });

    observarConteudo();

    // Inicia o carrossel automatico assim que o script carrega
    iniciarAutoplay();
})();
