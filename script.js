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

    // --- Lógica para Negrito no Sobrenome ---
    if (data.name) {
        const nameArray = data.name.split(' ');
        const lastName = nameArray.pop(); // Pega o último
        const firstNames = nameArray.join(' '); // Junta o resto
        
        // Se houver apenas um nome, exibe só ele em negrito, senão faz a mistura
        if(firstNames.length > 0) {
            userName.innerHTML = `${firstNames} <strong>${lastName}</strong>`;
        } else {
            userName.innerHTML = `<strong>${lastName}</strong>`;
        }
    }
    // ----------------------------------------

    userDescription.textContent = data.description;

    // 2. Renderizar Links Principais (Botões)
    data.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.classList.add('link-btn');
        a.target = '_blank';
        a.textContent = link.title;
        linksList.appendChild(a);
    });

    // 3. Renderizar Social Links (Ícones)
    data.socialLinks.forEach(social => {
        const a = document.createElement('a');
        a.href = social.url;
        a.classList.add('social-btn');
        a.target = '_blank';
        a.setAttribute('aria-label', social.platform);

        const i = document.createElement('i');
        i.className = social.icon; 

        a.appendChild(i);
        socialList.appendChild(a);
    });
}

loadData();

// 5. Lógica do Dark Mode
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = '☀️';
}

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggleBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});