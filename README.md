# 🔗 My Links - Agregador de Links Pessoal

> Um clone do Linktree desenvolvido para centralizar minha presença digital e praticar conceitos de Frontend moderno.

![Badge de Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-green)
![Badge de Licença](https://img.shields.io/badge/License-MIT-blue)

## 💻 Sobre o Projeto

Este projeto é uma página web responsiva que lista links importantes e redes sociais de um perfil. Foi construído com foco na separação de responsabilidades:
* **HTML:** Estrutura semântica.
* **CSS:** Estilização com Variáveis e Flexbox.
* **JavaScript:** Consumo de dados via JSON e manipulação do DOM.

O objetivo principal foi praticar o uso de **Fetch API** para carregar dados dinamicamente de um arquivo JSON externo, simulando o consumo de uma API REST, além de implementar persistência de dados local (Dark Mode).

## ⚙️ Funcionalidades

- [x] **Renderização Dinâmica:** Os links e informações do perfil são carregados de um arquivo `dados.json`.
- [x] **Dark Mode:** Tema escuro/claro com persistência automática usando `localStorage`.
- [x] **Responsividade:** Layout adaptável para dispositivos móveis e desktop.
- [x] **Efeitos Visuais:** Destaque no sobrenome e animações suaves nos botões.

## 🛠 Tecnologias Utilizadas

* **HTML5**
* **CSS3** (CSS Variables, Flexbox)
* **JavaScript** (ES6+, Async/Await, Fetch API)
* **FontAwesome** (Ícones)
* **Google Fonts** (Font Inter)

## 🚀 Como Rodar o Projeto

Para visualizar este projeto corretamente, é necessário rodá-lo em um servidor local (devido às políticas de segurança do navegador CORS para requisições `fetch`).

### Pré-requisitos
* Um navegador moderno.
* VS Code com a extensão **Live Server** (recomendado).

### Passo a Passo

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/ovictoralmeida/my-links-agregador-de-links-pessoal.git](https://github.com/ovictoralmeida/my-links-agregador-de-links-pessoal.git)
    ```

2.  **Acesse a pasta:**
    ```bash
    cd my-links-agregador-de-links-pessoal
    ```

3.  **Inicie o servidor:**
    * Se estiver usando o **VS Code**, clique com o botão direito no arquivo `index.html` e selecione **"Open with Live Server"**.

## 📂 Estrutura de Arquivos
    ├── index.html      # Estrutura da página 
    ├── style.css       # Estilos e temas (Dark/Light) 
    ├── script.js       # Lógica de consumo da API e DOM 
    ├── dados.json      # "Banco de dados" dos links 
    └── README.md       # Documentação

## 🎨 Layout

![Screenshot do Projeto](./screenshot.png)

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se à vontade para usá-lo como base para seus estudos.

---
Desenvolvido por [Victor Almeida](https://www.linkedin.com/in/victor-almeidadev/)