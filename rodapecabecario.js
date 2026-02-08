/**
 * ATLAS DEVELOPMENT - ARQUIVO MESTRE
 * Contém: Header, Footer, VLibras, Widget Acessibilidade e WhatsApp.
 * Atualizado: Redirecionamento de Login para App.principal/login.atlas.html
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Injeta o HTML Estrutural
    renderizarEstrutura();
    
    // 2. Injeta Ferramentas Flutuantes (Zap e Acessibilidade)
    renderizarFerramentasFlutuantes();

    // 3. Ativa as funções interativas
    ativarFuncionalidades();
});

function renderizarEstrutura() {
    // Caminho da tela de login
    const loginPath = 'App.principal/login.atlas.html';

    // --- HTML DO CABEÇALHO (MENU) ---
    const htmlCabecalho = `
    <nav id="navbar" class="fixed w-full z-50 transition-all duration-300 py-6 bg-transparent">
        <div class="container mx-auto px-4 md:px-8 flex justify-between items-center">
            <!-- LOGO -->
            <a href="index.html" class="flex items-center gap-2 group">
                <div class="relative h-12 md:h-14 flex items-center">
                    <img 
                        src="logo.png" 
                        alt="Logo Atlas" 
                        class="h-full w-auto object-contain"
                        onerror="this.style.display='none'; document.getElementById('fallback-logo-nav').style.display='flex';"
                    >
                    <div id="fallback-logo-nav" class="hidden flex items-center gap-2" style="display: none;">
                        <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-0 transition-all">
                            <span class="text-white font-bold text-xl">A</span>
                        </div>
                        <span class="text-2xl font-bold tracking-widest text-white group-hover:text-blue-400 transition-colors">ATLAS</span>
                    </div>
                </div>
            </a>

            <!-- MENU DESKTOP -->
            <div class="hidden md:flex items-center gap-8">
                <a href="index.html" class="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors relative group">Início<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span></a>
                <a href="index.html#servicos" class="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors relative group">Serviços<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span></a>
                <a href="index.html#projetos" class="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors relative group">Projetos<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span></a>
                <a href="index.html#planos" class="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors relative group">Planos<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span></a>
                <a href="index.html#sobre" class="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors relative group">Sobre Nós<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span></a>
                
                <button onclick="window.location.href='${loginPath}'" class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                    <i data-lucide="user" class="w-4 h-4"></i>
                    Área do Cliente
                </button>
            </div>

            <!-- BOTÃO MOBILE -->
            <button id="mobile-menu-btn" class="md:hidden text-white hover:text-blue-400 transition-colors">
                <i data-lucide="menu" class="w-7 h-7"></i>
            </button>
        </div>

        <!-- MENU MOBILE -->
        <div id="mobile-menu" class="hidden md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 transition-all duration-300 shadow-xl">
            <div class="flex flex-col p-4 gap-4">
                <a href="index.html" class="mobile-link text-slate-300 hover:text-blue-400 font-medium py-2 border-b border-slate-800">Início</a>
                <a href="index.html#servicos" class="mobile-link text-slate-300 hover:text-blue-400 font-medium py-2 border-b border-slate-800">Serviços</a>
                <a href="index.html#projetos" class="mobile-link text-slate-300 hover:text-blue-400 font-medium py-2 border-b border-slate-800">Projetos</a>
                <a href="index.html#planos" class="mobile-link text-slate-300 hover:text-blue-400 font-medium py-2 border-b border-slate-800">Planos</a>
                <a href="index.html#sobre" class="mobile-link text-slate-300 hover:text-blue-400 font-medium py-2 border-b border-slate-800">Sobre Nós</a>
                <button onclick="window.location.href='${loginPath}'" class="w-full bg-blue-600 py-3 rounded-lg text-white font-bold mt-2 hover:bg-blue-700">
                    Acessar Conta
                </button>
            </div>
        </div>
    </nav>
    `;

    // --- HTML DO RODAPÉ (FOOTER) ---
    const htmlRodape = `
    <footer class="bg-slate-950 border-t border-slate-900 pt-16 pb-8 mt-auto">
        <div class="container mx-auto px-4 md:px-8">
            <div class="grid md:grid-cols-4 gap-12 mb-12">
                <div class="col-span-1 md:col-span-1">
                    <a href="index.html" class="flex items-center gap-2 mb-4 group">
                        <div class="relative h-12 flex items-center">
                            <img 
                                src="logo.png" 
                                alt="Logo Atlas" 
                                class="h-full w-auto object-contain"
                                onerror="this.style.display='none'; document.getElementById('fallback-logo-footer').style.display='flex';"
                            >
                            <div id="fallback-logo-footer" class="hidden flex items-center gap-2" style="display: none;">
                                <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <span class="text-white font-bold text-xl">A</span>
                                </div>
                                <span class="text-xl font-bold tracking-widest text-white">ATLAS</span>
                            </div>
                        </div>
                    </a>
                    <p class="text-slate-500 text-sm mb-6">Criando o futuro digital através de websites e aplicativos inovadores.</p>
                    
                    <div class="flex gap-4">
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all"><i data-lucide="instagram" class="w-5 h-5"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all"><i data-lucide="linkedin" class="w-5 h-5"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-black hover:text-white transition-all" title="Beach Hub / GitHub"><i data-lucide="github" class="w-5 h-5"></i></a>
                    </div>
                </div>

                <div>
                    <h4 class="text-white font-bold mb-6">Empresa</h4>
                    <ul class="space-y-3 text-slate-400 text-sm">
                        <li><a href="index.html#sobre" class="hover:text-blue-400 transition-colors">Sobre Nós</a></li>
                        <li><a href="index.html#projetos" class="hover:text-blue-400 transition-colors">Portfólio</a></li>
                        <li><a href="#" class="hover:text-blue-400 transition-colors">Carreiras</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-white font-bold mb-6">Serviços</h4>
                    <ul class="space-y-3 text-slate-400 text-sm">
                        <li><a href="index.html#planos" class="hover:text-blue-400 transition-colors text-blue-300 font-semibold">Nossos Planos</a></li>
                        <li><a href="#" class="hover:text-blue-400 transition-colors">Criação de Sites</a></li>
                        <li><a href="#" class="hover:text-blue-400 transition-colors">PWAs</a></li>
                        <li><a href="#" class="hover:text-blue-400 transition-colors">E-commerce</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-white font-bold mb-6">Área do Cliente</h4>
                    <p class="text-slate-500 text-sm mb-4">Acesse seus projetos e faturas.</p>
                    <button onclick="window.location.href='${loginPath}'" class="px-6 py-2 border border-slate-700 hover:border-blue-500 text-slate-300 hover:text-white rounded transition-colors text-sm">Login Atlas</button>
                </div>
            </div>
            
            <div class="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-600 text-sm">
                <!-- Selos de Segurança e Governo -->
                <div class="flex flex-col gap-2">
                    <p>&copy; 2026 Atlas Development.</p>
                    <div class="flex flex-wrap gap-2">
                        <div class="flex items-center gap-2 px-3 py-1 bg-blue-900/20 rounded-full border border-blue-900/30">
                            <i data-lucide="lock" class="w-3 h-3 text-emerald-400"></i>
                            <span class="text-xs text-emerald-400 font-medium">SSL Seguro & Proteção de Dados</span>
                        </div>
                        <div class="flex items-center gap-2 px-3 py-1 bg-yellow-900/20 rounded-full border border-yellow-700/30">
                            <i data-lucide="award" class="w-3 h-3 text-yellow-400"></i>
                            <span class="text-xs text-yellow-400 font-medium">Incentivo Digital Gov.BR</span>
                        </div>
                    </div>
                </div>
                
                <div class="flex gap-6 mt-4 md:mt-0">
                    <a href="#" class="hover:text-slate-400">Termos</a>
                    <a href="#" class="hover:text-slate-400">Privacidade</a>
                </div>
            </div>
        </div>
    </footer>
    `;

    // Injeta nos containers
    const headerEl = document.getElementById('atlas-header');
    const footerEl = document.getElementById('atlas-footer');

    if (headerEl) headerEl.innerHTML = htmlCabecalho;
    if (footerEl) footerEl.innerHTML = htmlRodape;
}

function renderizarFerramentasFlutuantes() {
    // 1. Botão do WhatsApp (Canto Inferior Direito)
    const zapBtn = document.createElement('a');
    zapBtn.href = "https://wa.me/5528981015677?text=Olá,%20gostaria%20de%20fazer%20um%20orçamento.";
    zapBtn.target = "_blank";
    zapBtn.className = "fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center animate-bounce";
    zapBtn.style.animationDuration = "3s";
    zapBtn.innerHTML = `<i data-lucide="message-circle" class="w-8 h-8"></i>`;
    document.body.appendChild(zapBtn);

    // 2. Widget de Acessibilidade (Canto Inferior Esquerdo)
    const accessWidget = document.createElement('div');
    accessWidget.className = "fixed bottom-6 left-6 z-50 flex flex-col gap-2 items-start";
    accessWidget.innerHTML = `
        <button id="toggle-access" class="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all" title="Acessibilidade">
            <i data-lucide="accessibility" class="w-6 h-6"></i>
        </button>
        <div id="access-panel" class="hidden bg-slate-800 p-4 rounded-lg shadow-xl border border-slate-700 flex-col gap-3 min-w-[150px] mb-2">
            <span class="text-white text-xs font-bold uppercase border-b border-slate-700 pb-2">Acessibilidade</span>
            <button onclick="mudarTamanhoFonte(1)" class="flex items-center gap-2 text-slate-300 hover:text-white text-sm">
                <i data-lucide="zoom-in" class="w-4 h-4"></i> Aumentar Texto
            </button>
            <button onclick="mudarTamanhoFonte(-1)" class="flex items-center gap-2 text-slate-300 hover:text-white text-sm">
                <i data-lucide="zoom-out" class="w-4 h-4"></i> Diminuir Texto
            </button>
            <button onclick="alternarAltoContraste()" class="flex items-center gap-2 text-slate-300 hover:text-white text-sm">
                <i data-lucide="sun" class="w-4 h-4"></i> Alto Contraste
            </button>
        </div>
    `;
    document.body.appendChild(accessWidget);

    // 3. Injeção do VLibras (Gov Federal)
    const vlibrasContainer = document.createElement('div');
    vlibrasContainer.innerHTML = `
        <div vw class="enabled">
            <div vw-access-button class="active"></div>
            <div vw-plugin-wrapper>
                <div class="vw-plugin-top-wrapper"></div>
            </div>
        </div>
    `;
    document.body.appendChild(vlibrasContainer);

    // Script do VLibras
    const scriptVlibras = document.createElement('script');
    scriptVlibras.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    scriptVlibras.onload = () => {
        new window.VLibras().Widget('https://vlibras.gov.br/app');
    };
    document.body.appendChild(scriptVlibras);
}

// --- FUNÇÕES DE ACESSIBILIDADE ---
let zoomAtual = 100;

function mudarTamanhoFonte(direcao) {
    if (direcao === 1 && zoomAtual < 150) zoomAtual += 10;
    if (direcao === -1 && zoomAtual > 80) zoomAtual -= 10;
    document.documentElement.style.fontSize = `${zoomAtual}%`;
}

function alternarAltoContraste() {
    document.body.classList.toggle('high-contrast');
    const isContrast = document.body.classList.contains('high-contrast');
    
    if (isContrast) {
        document.body.style.filter = "invert(1) hue-rotate(180deg)";
        const media = document.querySelectorAll('img, video, iframe');
        media.forEach(el => el.style.filter = "invert(1) hue-rotate(180deg)");
    } else {
        document.body.style.filter = "none";
        const media = document.querySelectorAll('img, video, iframe');
        media.forEach(el => el.style.filter = "none");
    }
}

function ativarFuncionalidades() {
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Toggle menu acessibilidade
    const btnAccess = document.getElementById('toggle-access');
    const panelAccess = document.getElementById('access-panel');
    if(btnAccess && panelAccess) {
        btnAccess.addEventListener('click', () => {
            panelAccess.classList.toggle('hidden');
            panelAccess.classList.toggle('flex');
        });
    }

    // Scroll Navbar
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.remove('bg-transparent', 'py-6');
                navbar.classList.add('bg-slate-900/95', 'shadow-lg', 'backdrop-blur-md', 'py-3');
            } else {
                navbar.classList.add('bg-transparent', 'py-6');
                navbar.classList.remove('bg-slate-900/95', 'shadow-lg', 'backdrop-blur-md', 'py-3');
            }
        }
    });

    // Menu Mobile
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        const novoBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(novoBtn, btn);
        novoBtn.addEventListener('click', () => menu.classList.toggle('hidden'));
        
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => menu.classList.add('hidden'));
        });
    }
}


