# 🍔 MenuFlash

> Sistema desenvolvido como projeto acadêmico do 1º semestre do curso de Sistemas de Informação.

## 📖 Sobre o Projeto

O **MenuFlash** é uma aplicação web *full-stack* (com back-end simulado) criada para solucionar um problema recorrente no ambiente universitário: as longas filas nas lanchonetes durante os intervalos.

O sistema visa reduzir o "excesso" de filas, facilitar os pedidos nas lanchonetes e otimizar o tempo dos alunos através de uma interface responsiva e intuitiva.

### 🎯 Funcionalidades Principais
- **Redução de Filas:** Diminuir o tempo de espera nos horários de pico.
- **Agilidade:** Facilitar a visualização do cardápio e a realização dos pedidos.
- **Busca Inteligente:** Filtragem de itens do cardápio em tempo real.
- **Gestão de Sessão:** Armazenamento local de dados do usuário.

---

## 🚀 Tecnologias Utilizadas

### Front-end
- **HTML5:** Estrutura semântica das páginas.
- **CSS3:** Estilização customizada e responsividade.
- **JavaScript (Vanilla/ES6+):** Lógica do lado cliente, manipulação de DOM e consumo de API.

### Frameworks e Bibliotecas
- **Bootstrap 5.3.3:** Framework CSS para componentes responsivos (Navbar, cards, modais, formulários).
- **Font Awesome 6.5.1:** Biblioteca de ícones vetoriais.
- **Fuse.js 6.6.2:** Biblioteca para busca e filtragem *fuzzy* (aproximada).

### Back-end e Dados
- **Node.js:** Ambiente de execução JavaScript.
- **JSON Server:** API REST simulada para desenvolvimento e testes.
- **JSON:** Formato de dados para persistência simulada.
- **Local Storage & SessionStorage:** Armazenamento temporário e de sessão no navegador.

### Ferramentas e Funcionalidades Técnicas
- **NPM:** Gerenciador de pacotes.
- **Fetch API:** Requisições HTTP assíncronas (Promises/async-await).
- **Google Fonts:** Tipografia web (Montserrat e Poppins).

---

## 📸 Galeria de Telas

<details>
  <summary><b>📱 Clique para ver as telas MOBILE</b></summary>
  
  <div align="center">
    <img src="img/mobile1.png" width="200px">
    <img src="img/mobile2.png" width="200px">
    <img src="img/mobile3.png" width="200px">
    <img src="img/mobile4.png" width="200px">
    <img src="img/mobile5.png" width="200px">
    <img src="img/mobile6.png" width="200px">
    <img src="img/mobile7.png" width="200px">
    <img src="img/mobile8.png" width="200px">
    <img src="img/mobile9.png" width="200px">
    <img src="img/mobile10.png" width="200px">
  </div>
</details>

<details>
  <summary><b>💻 Clique para ver as telas DESKTOP</b></summary>
  
  <br>
  <img src="img/desktop1.png" width="100%">
  <img src="img/desktop2.png" width="100%">
  <img src="img/desktop3.png" width="100%">
  <img src="img/desktop4.png" width="100%">
  <img src="img/desktop5.png" width="100%">
  <img src="img/desktop6.png" width="100%">
  <img src="img/desktop7.png" width="100%">
  <img src="img/desktop8.png" width="100%">
  <img src="img/desktop9.png" width="100%">
  <img src="img/desktop10.png" width="100%">

  </details>

## 📦 Como executar o projeto

Siga as instruções abaixo para rodar a aplicação em sua máquina local.

### Pré-requisitos
Certifique-se de ter o **Node.js** instalado em sua máquina.

### Passo a passo

1. **Clone o repositório**
```bash  
   git clone [https://github.com/SEU-USUARIO/puc-menuflash.git](https://github.com/SEU-USUARIO/puc-menuflash.git)

```

2. **Entre na pasta do projeto**
```bash  
   cd puc-menuflash

```

3. **Instale as dependências - Este comando instalará o json-server necessário para rodar a API.**
```bash  
   npm install

```

4. **Inicie a aplicação Execute o comando abaixo para iniciar o servidor e abrir o site.**
```bash 
   npm start

```

O servidor será iniciado na porta 3000. 
Acesse pelo navegador: http://localhost:3000.