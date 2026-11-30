# Registro de Alterações da Sessão

## 1. Barra do topo (header2) — email e botão Login/Exit

**Arquivo:** `js/firebase-init.js`

- Corrigido erro `getFirestore(app)` que quebrava a execução (API modular usada em projeto compat).
- Substituído por `firebase.firestore()`.
- `onAuthStateChanged` agora gerencia o botão dinamicamente:
  - Logado → mostra email/nome, botão **Exit** chama `logout()`
  - Deslogado → mostra convite "Faça login para acessar sua conta", botão **Login** redireciona para `./html/login.html`

**Arquivos:** `index.html`, `html/cyber-security.html`, `html/dev-desktop-mobile.html`, `html/dev-web-fullstack.html`

- Texto inicial do botão alterado de `Exit` para `Login`.
- Removido `onClick="logout()"` hardcoded do HTML.

---

## 2. Convite para login no lugar do email

**Arquivo:** `js/firebase-init.js`

- Quando deslogado, `#usuarioInfo` exibe: **"Faça login para acessar sua conta"**

---

## 3. Botão Login/Exit no mobile ultrapassando a borda

**Arquivo:** `css/usuarioPosts.css`

- Removido `width: 100px` fixo do botão — causava borda maior que o texto.
- Adicionado `white-space: nowrap`, `box-sizing: border-box`, `flex-shrink: 0`.
- No breakpoint `max-width: 600px`: botão com `font-size: 13px` e `padding: 5px 12px`.
- `#usuarioInfo` com `flex: 1`, `overflow: hidden`, `text-overflow: ellipsis`.

---

## 4. Duas faixas do topo se sobrepondo

**Arquivo:** `css/usuarioPosts.css`
- `.header2`: adicionado `top: 0` explícito, `z-index: 5`.

**Arquivo:** `css/stylescybersecurity.css`
- `.header` (dourada): trocado `margin-top` por `top: 35px` (altura da barra preta).
- Menu dropdown mobile `.nav-itens`: `top` atualizado para `130px` (35 + 95).

---

## 5. Redução de altura das barras

**Arquivo:** `css/usuarioPosts.css`
- `.header2`: `padding` de `9px` → `6px` (−3px por lado).

**Arquivo:** `css/stylescybersecurity.css`
- `.header`: `height` de `100px` → `95px` (−5px).
- `top` da dourada: `38px` → `35px`.
- Menu dropdown: `top` de `138px` → `130px`.

---

## 6. Animação de ofuscação das imagens no mobile (seção carrossel)

**Arquivo:** `css/stylescybersecurity.css` — dentro de `@media (max-width: 830px)`
- Substituído `.car-img { filter: blur(5px); opacity: 0.5; }` fixo por:
  - `.car-img img` → `brightness(0.4)` padrão
  - `.item.active .car-img img` → animação `fadeInThenDim` (entra clara, termina ofuscada)
  - `@keyframes fadeInThenDim`: 0%→40% `brightness(1)`, 40%→100% `brightness(0.4)`

**Arquivo:** `css/style.css` — dentro de `@media (max-width: 600px)`
- Mesmo padrão de regras flat para compatibilidade total sem CSS nesting.
- Estado inativo: `brightness(0.4)`.
- Estado `.item.active`: animação `fadeInThenDim 1.4s ease forwards`.

---

## 7. Item "Gestor de Trafego" no menu

**Arquivo:** `index.html`
- Adicionado `<li>` com link `#plans2` entre "Planos" e "Contato" no `nav-itens`.

---

## 8. Postagens dos visitantes não apareciam

**Causa:** dois `onAuthStateChanged` registrados (um em `firebase-init.js`, outro em `mensagens2.js`) e `const db` declarado duas vezes causavam conflito.

**Solução:** tudo consolidado em um único `onAuthStateChanged` no `firebase-init.js`:
- UI do header (email + botão)
- Listagem das postagens do Firestore (`db.collection('postagens')`)

**Arquivo:** `js/mensagens2.js`
- Esvaziado / simplificado — lógica movida para `firebase-init.js`.

---

## Pendente no momento do encerramento

- Postagens ainda não aparecendo no `index.html` após consolidação.
- Próximo passo: verificar se `mensagens2.js` precisa ser removido da tag `<script>` do `index.html` ou se há outro conflito remanescente.
- Página de teste `teste-mensagens.html` criada na raiz — **remover antes de publicar**.

---

## 9. Correções de bugs (sessão de revisão)

**Causa das postagens não aparecerem na home:** `js/firebase-init.js` declarava
`const db = firebase.firestore()` sem usar, e `js/pages/home/mensagens.js` declarava
`const db` de novo. Como scripts clássicos compartilham o escopo léxico global, o
segundo script morria com `SyntaxError: Identifier 'db' has already been declared`.

- `js/firebase-init.js`: removido o `db` inútil; `#usuarioInfo`/`#logoutBtn` agora
  têm checagem de existência (login e cadastro não têm esses elementos) e o texto
  do usuário usa `textContent` em vez de `innerHTML`; o link do botão Login agora
  funciona tanto na raiz quanto em `/html/`.
- `js/pages/home/mensagens.js` e `js/mensagens2.js`: assinatura/listeners criados
  uma única vez (o `onAuthStateChanged` dispara várias vezes).
- `js/scripts2.js`: corrigido índice do thumb (`thumbItems[listItems.length - 1]`).
- Firebase padronizado em **10.12.2 compat** em todas as páginas; removido o
  `firebase-firestore.js` (modular) que quebrava o `firebase.firestore()` no login.
- Removidas as tags `<script>` de `js/pages/home/home.js`, que não existe mais no
  projeto limpo (a função `logout()` vive em `firebase-init.js`).
- `html/cyber-security.html`: removido `<a>` não fechado e o texto solto ` n,` que
  aparecia na tela.
- `html/lei_geral_lgpd.html`: `<body></body>` vazio corrigido e `<lo>` (tag
  inexistente) trocada por `<div>`.
- `index.html`: `og:image`/`twitter:image` apontando para arquivo inexistente,
  `</strong>` e `</div>` sobrando, fontes/preconnect duplicados.
- Removidos `fix_indicators.py`, `teste-mensagens.html`, `js/auth-ui.js` (vazio) e
  `js/script10.js` (código morto).

---

## 10. Página "Dev Desktop & Mobile" — telas reais dos APKs

**Arquivos:** `html/dev-desktop-mobile.html`, `css/pages/dev-desktop-web.css`,
`assets/images/img-apps/`

- 17 capturas de tela dos apps Android foram recortadas (barra de navegação do
  Android removida), redimensionadas para 560px e salvas em
  `assets/images/img-apps/` (~1,1 MB no total, todas com `loading="lazy"`).
- `app-desktop-autoclick.jpg` gerada a partir de
  `assets/images/img-cybersecurity/app-desktop-autoclick2.png` para o mockup de
  notebook.
- Nova seção **"Apps publicados"** (`id="apps"`), logo depois do hero, com dois
  projetos e 8 telas cada:
  - **Alex Arantes — Dev & CyberSecurity** (app pessoal): início, especialidades,
    planos, empresarial, pagamento Pix, orçamento, contato e perfil verificado.
  - **Ministério We Are The Church** (projeto de cliente): início, acesso rápido,
    mídias, vídeos, cursos, contato, redes e FAQ & Pix.
- Grade responsiva: 4 colunas no desktop, 3 em `max-width: 1023px` e 2 em
  `max-width: 639px`, com legenda por tela.
- Bloco final "Instalados no celular" (`app-android-home.jpg`) mostrando os dois
  ícones na tela inicial do Android.
- Botões de download em cada app: `downloads/app-release.apk` e o novo
  `downloads/menezes-mene-v2.apk` (versão de teste).
- Removidas as referências ao pacote `com.aistudio.alexarantes.sgqemc` e as
  menções a "Android Studio" (texto dos serviços e lista de stack).

## 11. Hero com mockups reais (celular + notebook)

**Arquivo:** `css/pages/dev-desktop-web.css` (seção "Celulares e notebook reais")

- O desenho em CSS (notebook e celular falsos) foi substituído por mockups com
  as telas reais: moldura metálica, tela arredondada, câmera punch-hole e botões
  laterais nos celulares; tela, câmera e base no notebook.
- Medidas em `cqw` (`container-type: inline-size`), então os mockups escalam
  junto com o container.
- Composição final em palco único (`aspect-ratio: 470 / 340`): o **notebook é a
  base** (100% da largura) e os **dois celulares ficam menores sobre a metade
  direita** (30% e 23%), em `position: absolute`.
- Animação **no carregamento da página** (`@keyframes`, não no scroll):
  1. notebook — `dev-laptop-in`, atraso 0.1s
  2. celular do Ministério — `dev-phone-in`, atraso 0.75s
  3. celular Alex Arantes — `dev-phone-in`, atraso 0.95s (entram em `scale(1.22)`
     e encolhem até o tamanho final)
  4. selos — `dev-badge-in`, atraso 1.55s
- `@media (prefers-reduced-motion: reduce)` desliga todas as animações.
- Selos (Electron.js, React Native, Kotlin, Firebase) em linha única acima dos
  dispositivos.
- Removido `dev-revelar` do `.dev-hero-visual` para a entrada não depender do
  scroll.
- Durante a implementação a ordem foi testada duas vezes: primeiro notebook
  abaixo dos celulares em fluxo normal, depois em animação de scroll; o resultado
  final é o palco sobreposto descrito acima.

## 12. Selos de tecnologia passando por cima da barra do topo

**Arquivo:** `css/pages/dev-desktop-web.css`

- **Causa:** `.dev-showcase-badges` usava `z-index: 4`, o mesmo do header fixo
  (`.header`), e como `<main>` vem depois de `<header>` no HTML os selos pintavam
  sobre a barra ao rolar a página.
- **Correção:** `z-index: 3` — abaixo do header (4) e acima dos dispositivos
  (notebook `1`, celulares `2`).

## 13. Galeria de telas em leque de cartas

**Arquivo:** `css/pages/dev-desktop-web.css` (seção "Galeria de telas")

- Cada tela começa agrupada no centro da própria linha, inclinada
  (`±10°`), reduzida (`scale .9`), deslocada 42px para baixo e com
  `opacity: .4` — o leque fechado.
- Ao entrar na tela, as cartas se redistribuem para o grid com atraso em cascata
  de `0.07s` por carta e `0.8s` de transição.
- O centro do leque acompanha o número de colunas pela variável
  `--leque-centro` (1.5 no desktop, 1 em ≤1023px e 0.5 em ≤639px) e a coluna de
  cada carta vem de `--c` (definida por `:nth-child`).
- O cabeçalho do app (`.dev-app-topo`) entra antes das cartas.
- O efeito usa o mesmo gatilho de scroll da página (`animarAoRolar`), que remove
  a classe `visivel` quando a seção sai da tela — por isso a animação **repete
  sempre**, inclusive subindo a página.

## 14. Google Analytics na página Full Stack

**Arquivo:** `html/dev-web-fullstack.html`

- Incluído o **Google Tag Manager** `GTM-P2W8QTHC` (mesmo container do
  `index.html`) com o script no `<head>` e o `noscript` logo após `<body>`.
- Verificado em execução: `dataLayer` recebe `gtm.js`, o container carrega e a
  propriedade GA4 **`G-WYSQ3HF6NT`** é inicializada na página.
- Na seção **Stack** ("Tecnologias que uso no dia a dia") foram adicionados
  **Google Analytics** (destacado em verde, com ✓ e os IDs no `title`) e
  **Google Tag Manager**, depois de `SEO`.
- Estilo novo em `css/pages/dev-web.css`: `.dev-stack li.dev-stack-ativo`.

## 15. Vídeos do YouTube quebrando

**Arquivo:** `html/dev-desktop-mobile.html`

- **Causa:** aberta por `file://`, a página não envia referer e o player do
  YouTube recusa o embed com **erro 153** ("Erro de configuração do player").
  Servida por HTTP funciona normalmente.
- **Correção:** o clique na capa verifica `window.location.protocol`; em `file:`
  o vídeo abre em nova aba no YouTube, nos demais casos o `iframe` é embutido
  como antes (`playsinline=1` adicionado).
- Capas trocadas de `hqdefault` (480×360, 4:3) para `maxresdefault` (1280×720,
  16:9), com `onerror` caindo para `hqdefault` e `width`/`height` declarados.

---

## 16. Portfólio (cyber-security): Agendamento de Viagens e apps Android

**Arquivo:** `html/cyber-security.html`, `css/stylescybersecurity.css`,
`assets/images/img-cybersecurity/`

- O card "Agendamento de Viagens" usava o placeholder `otimize-site.png`. Passou a
  usar `agendamento-viagens.jpg` (1200×604, 128 KB), captura real de
  `agendamento-viagens.vercel.app`; o placeholder foi removido por não ser mais
  referenciado.
- O link do card aponta para `https://agendamento-viagens.vercel.app/` com
  `target="_blank"` e `rel="noopener noreferrer"` (abre em nova aba, sem perder o
  portfólio).
- Dois cards novos ao final de "Meus Projetos", um por app Android, cada um com
  **uma** tela do projeto (a primeira de cada app na página
  `html/dev-desktop-mobile.html`):
  - **App Android - Alex Arantes** → `app-android-alex.jpg`
  - **App Android - Ministério We Are The Church** → `app-android-ministerio.jpg`
- As duas capas foram compostas (1200×670) a partir das telas em
  `app-alex-home.jpg` e `app-igreja-inicio.jpg`: fundo em gradiente escuro,
  brilho suave (ciano e verde) e o celular centralizado com cantos arredondados,
  no mesmo formato do recorte de `200px` usado por `.projetos-imagem`.
- Ambos os cards apontam para `./dev-desktop-mobile.html#apps`, onde estão todas
  as telas e os botões de download dos APKs.
- `.projetos-caixa > a` e `.projetos-card` receberam `height: 100%` para os cards
  da mesma linha terminarem alinhados.

---

## 17. Hero da página Full Stack: ecossistema web + desktop + mobile

**Arquivos:** `html/dev-web-fullstack.html`, `css/pages/dev-fullstack-web.css`,
`css/pages/dev-mockups.css`, `css/pages/dev-web.css`

- O cartão de código (`dev-code-card`) saiu do hero e no lugar entrou uma
  composição em camadas, mostrando o ecossistema completo:
  1. **site** — janela de navegador com `meu-site.png` e a URL `alexarantes.com.br`
  2. **desktop** — notebook com o app desktop Auto Click na frente do navegador
  3. **mobile** — os dois celulares (apps Alex Arantes e Ministério) no canto direito
- Palco `.dev-eco` com `aspect-ratio: 470 / 420` e filhos posicionados em `%`, então
  a composição escala junto com a coluna.
- Destaque **"Ecossistema completo"** abaixo da imagem, com selos Web, Desktop e
  Mobile (`.eco-legenda`).
- Entrada em cascata quando a seção aparece: navegador → notebook → celular do
  Ministério → celular do Alex; respeita `prefers-reduced-motion`.
- Os mockups de notebook e celular saíram de `css/pages/dev-desktop-web.css` para
  o novo `css/pages/dev-mockups.css`, compartilhado pelas duas páginas dev. O
  `dev-desktop-web.css` ficou só com a composição/hero da página mobile.
- Removido de `css/pages/dev-web.css` o bloco `.dev-code-*`, que ficou sem uso.

## 18. Card "Otimize" de volta ao portfólio

**Arquivos:** `html/cyber-security.html`, `css/stylescybersecurity.css`,
`assets/images/img-cybersecurity/otimize-site.png`

- A imagem `otimize-site.png` foi recuperada do histórico do Git (havia sido
  removida na troca da imagem do Agendamento de Viagens).
- Novo card ao final de "Meus Projetos": **Otimize - Bot de Atendimento WhatsApp**,
  com a landing page do projeto.
- Como o projeto ainda não tem URL publicada, o card é um `<div>` (sem link) com a
  classe `.projetos-card--sem-link`, que mantém o cursor padrão em vez de pointer.

---

## Estado do repositório ao final da sessão

- Branch `main` sincronizada com `origin/main`.
- Commits da sessão: `5aecf38`, `fb707d8`, `771b8b6`, `eb2cb2a`, `a7e1772`,
  `3c9ff6a`, `0272932`, `2619203`.
- Aviso do GitHub: `downloads/menezes-mene-v2.apk` tem 93,76 MB (acima do
  recomendado de 50 MB, abaixo do limite de 100 MB). Para reduzir o repositório,
  avaliar Git LFS ou hospedagem externa do APK.
- Servidor de teste usado: `python -m http.server 5500` na raiz do projeto,
  acessando `/html/dev-desktop-mobile.html` e `/html/dev-web-fullstack.html`.

