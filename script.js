// Elementos do DOM
const profileImg = document.getElementById('profile-img');
const userName = document.getElementById('user-name');
const userDescription = document.getElementById('user-description');
const linksList = document.getElementById('links-list');
const socialList = document.getElementById('social-links');

async function loadData() {
    try {
        const response = await fetch('dados.json');
        const data = await response.json();
        renderPage(data);
    } catch (error) {
        console.error('Erro:', error);
    }
}

function renderPage(data) {
    // 1. Dados Pessoais
    profileImg.src = data.avatar;
    userName.textContent = data.name;
    userDescription.textContent = data.description;

    // 2. Renderizar Links Principais (Botões)
    data.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.classList.add('link-btn');
        a.target = '_blank';
        
        // Adiciona texto
        a.textContent = link.title;
        
        linksList.appendChild(a);
    });

    // 3. Renderizar Social Links (Ícones)
    data.socialLinks.forEach(social => {
        const a = document.createElement('a');
        a.href = social.url;
        a.classList.add('social-btn'); // Classe CSS diferente para os ícones
        a.target = '_blank';
        a.setAttribute('aria-label', social.platform); // Acessibilidade

        // Cria o elemento do ícone (<i>) baseado na classe do FontAwesome vinda do JSON
        const i = document.createElement('i');
        // O json traz algo como "fa-brands fa-github". Vamos aplicar isso.
        i.className = social.icon; 

        a.appendChild(i);
        socialList.appendChild(a);
    });
}

loadData();

// 5. Lógica do Dark Mode
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se o usuário já tinha escolhido um tema antes
const currentTheme = localStorage.getItem('theme');

// Se tiver salvo "dark", aplica a classe e muda o ícone
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = '☀️'; // Muda para sol
}

// Evento de Clique no Botão
themeToggleBtn.addEventListener('click', () => {
    // 1. Alterna a classe no body
    body.classList.toggle('dark-mode');

    // 2. Verifica se a classe foi adicionada para definir o tema
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark'); // Salva na memória
    } else {
        themeToggleBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light'); // Salva na memória
    }
});