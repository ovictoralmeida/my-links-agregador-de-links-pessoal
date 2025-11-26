// 1. Simulação dos Dados (JSON)
const userData = {
    name: "Seu Nome",
    bio: "Desenvolvedor Full Stack | HTML, CSS, JS, Node",
    avatar: "https://github.com/github.png", // Exemplo: usando avatar do GitHub
    links: [
        { title: "Meu Portfólio", url: "https://seusite.com" },
        { title: "LinkedIn", url: "https://linkedin.com" },
        { title: "GitHub", url: "https://github.com" },
        { title: "Instagram", url: "https://instagram.com" },
        { title: "Baixar Currículo", url: "#" }
    ]
};

// 2. Selecionando elementos do DOM
const profileImg = document.getElementById('profile-img');
const userName = document.getElementById('user-name');
const userBio = document.getElementById('user-bio');
const linksList = document.getElementById('links-list');

// 3. Função para renderizar os dados na tela
function renderPage() {
    // Atualiza Perfil
    profileImg.src = userData.avatar;
    userName.textContent = userData.name;
    userBio.textContent = userData.bio;

    // Atualiza Links (Loop)
    // Para cada item no array 'links', criamos um elemento HTML
    userData.links.forEach(link => {
        // Criar o elemento 'a'
        const linkElement = document.createElement('a');
        
        // Adicionar classes e atributos
        linkElement.classList.add('link-btn');
        linkElement.href = link.url;
        linkElement.target = "_blank"; // Abrir em nova aba
        linkElement.textContent = link.title;

        // Inserir na div pai
        linksList.appendChild(linkElement);
    });
}

// 4. Inicializar
renderPage();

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