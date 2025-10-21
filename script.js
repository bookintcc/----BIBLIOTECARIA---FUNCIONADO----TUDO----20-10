// script.js (versão limpa e corrigida)

// Dados iniciais
const initialBooks = [
    {
        id: 2,
        title: "Coraline",
        author: "Neil Gaiman",
        year: 2002,
        description: "Uma jovem descobre uma porta secreta para um mundo alternativo que é uma versão sombria e sinistra de sua própria vida.",
        genre: "fantasia",
        quantity: 1,
        cover: "livroo.jpg"
    },
    {
        id: 3,
        title: "Sherlock Holmes: Um Estudo em Vermelho",
        author: "Arthur Conan Doyle",
        year: 1887,
        description: "O primeiro romance de Sherlock Holmes, onde o detetive e Dr. Watson investigam um misterioso assassinato em Londres.",
        genre: "misterio",
        quantity: 1,
        cover: "livro2.jpg"
    },
    {
        id: 4,
        title: "Os Miseráveis",
        author: "Victor Hugo",
        year: 1862,
        description: "A história de Jean Valjean, um ex-condenado que busca redenção em meio à injustiça social na França do século XIX.",
        genre: "romance",
        quantity: 1,
        cover: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSnBtxf2bS4Kjvi8s3pnsQYjsXEG88AMUmm3hFn7g11z8ki8Wum"
    },
    {
        id: 5,
        title: "As Crônicas de Nárnia",
        author: "C. S. Lewis",
        year: 1950,
        description: "Crianças descobrem um mundo mágico chamado Nárnia, liderado pelo leão Aslan, e se envolvem em uma batalha épica entre o bem e o mal.",
        genre: "fantasia",
        quantity: 1,
        cover: "livro4.jpg"
    },
    {
        id: 6,
        title: "Duna",
        author: "Frank Herbert",
        year: 1965,
        description: "Em um planeta desértico, Paul Atreides lidera uma rebelião para controlar a substância mais valiosa do universo.",
        genre: "ficcao",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/81zN7udGRUL.jpg"
    },
    {
        id: 7,
        title: "1984",
        author: "George Orwell",
        year: 1949,
        description: "Em uma sociedade totalitária, Winston Smith luta contra a vigilância constante do Grande Irmão e a manipulação da verdade.",
        genre: "ficcao",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/819js3EQwbL.jpg"
    },
    {
        id: 8,
        title: "O Senhor dos Anéis: A Sociedade do Anel",
        author: "J.R.R. Tolkien",
        year: 1954,
        description: "Frodo Bolseiro inicia sua jornada perigosa para destruir o Um Anel e salvar a Terra-média da escuridão.",
        genre: "fantasia",
        quantity: 1,
        cover: "https://br.web.img3.acsta.net/medias/nmedia/18/92/91/32/20224832.jpg"
    },
    {
        id: 9,
        title: "O Guia do Mochileiro das Galáxias",
        author: "Douglas Adams",
        year: 1979,
        description: "A Terra é demolida para dar lugar a uma via expressa espacial, e Arthur Dent é salvo por seu amigo Ford Prefect, um alienígena disfarçado.",
        genre: "ficcao",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/81MandRgHRL._UF1000,1000_QL80_.jpg"
    },
    {
        id: 10,
        title: "O Hobbit",
        author: "J.R.R. Tolkien",
        year: 1937,
        description: "A aventura de Bilbo Bolseiro, que é levado a uma jornada para recuperar um tesouro guardado por um dragão.",
        genre: "fantasia",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/91M9xPIf10L.jpg"
    },
    {
        id: 11,
        title: "A Revolução dos Bichos",
        author: "George Orwell",
        year: 1945,
        description: "Uma sátira sobre a Revolução Russa, onde os animais de uma fazenda tomam o poder, mas acabam criando uma tirania ainda pior.",
        genre: "ficcao",
        quantity: 1,
        cover: "https://images.dlivros.org/George-Orwell/revolucao-bichos-george-orwell_large.webp"
    },
    {
        id: 12,
        title: "O Nome do Vento",
        author: "Patrick Rothfuss",
        year: 2007,
        description: "A história de Kvothe, um jovem com um talento mágico extraordinário que se torna o mais notório mago que o mundo já viu.",
        genre: "fantasia",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/81CGmkRG9GL.jpg"
    },
    {
        id: 13,
        title: "Dom Quixote",
        author: "Miguel de Cervantes",
        year: 1605,
        description: "Um fidalgo que leu tantos romances de cavalaria que enlouqueceu e decidiu se tornar um cavaleiro andante.",
        genre: "romance",
        quantity: 1,
        cover: "https://www.lpm.com.br/livros/imagens/dom_quixote_hq_9788525425669_hd.jpg"
    },
    {
        id: 14,
        title: "Cem Anos de Solidão",
        author: "Gabriel García Márquez",
        year: 1967,
        description: "A saga da família Buendía na cidade fictícia de Macondo, onde elementos fantásticos se misturam com a realidade.",
        genre: "realismo-magico",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/817esPahlrL.jpg"
    },
    {
        id: 15,
        title: "Orgulho e Preconceito",
        author: "Jane Austen",
        year: 1813,
        description: "A história de Elizabeth Bennet e sua conturbada relação com o Sr. Darcy em uma sociedade onde o status e o casamento são tudo.",
        genre: "romance",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/71Xta4Nf7uL._UF1000,1000_QL80_.jpg"
    },
    {
        id: 16,
        title: "O Sol é para Todos",
        author: "Harper Lee",
        year: 1960,
        description: "Uma história sobre racismo e injustiça no sul dos Estados Unidos, vista pelos olhos de uma criança.",
        genre: "ficcao",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/91WKPd60P4L.jpg"
    },
    {
        id: 17,
        title: "Sapiens: Uma Breve História da Humanidade",
        author: "Yuval Noah Harari",
        year: 2011,
        description: "Uma análise da história da humanidade, desde a Idade da Pedra até a era moderna, explorando como o Homo sapiens chegou a dominar o planeta.",
        genre: "nao-ficcao",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/81BTkpMrLYL.jpg"
    },
    {
        id: 18,
        title: "O Pequeno Príncipe",
        author: "Antoine de Saint-Exupéry",
        year: 1943,
        description: "Um piloto de avião cai no deserto e conhece um jovem príncipe que viajou de planeta em planeta em busca de sabedoria.",
        genre: "fantasia",
        quantity: 1,
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTqKZ3yThwD8LVzlCnxtmheV8AD6sDepyTWw&s"
    },
    {
        id: 19,
        title: "Frankenstein",
        author: "Mary Shelley",
        year: 1818,
        description: "A história do jovem cientista Victor Frankenstein, que cria uma criatura grotesca e é forçado a enfrentar as consequências de sua ambição.",
        genre: "terror",
        quantity: 1,
        cover: "https://cdl-static.s3-sa-east-1.amazonaws.com/blog/artigo/6739/images/frankenstein-edicao-bolso-de-luxo.jpg"
    },
    {
        id: 20,
        title: "Moby Dick",
        author: "Herman Melville",
        year: 1851,
        description: "A obsessiva jornada do Capitão Ahab para se vingar da gigantesca baleia branca que arrancou sua perna.",
        genre: "aventura",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/712mdW4zCcL._UF1000,1000_QL80_.jpg"
    },
    {
        id: 21,
        title: "A Culpa é das Estrelas",
        author: "John Green",
        year: 2012,
        description: "Dois adolescentes com câncer se conhecem em um grupo de apoio e embarcam em uma jornada inesquecível sobre a vida, o amor e a perda.",
        genre: "romance",
        quantity: 1,
        cover: "https://m.media-amazon.com/images/I/91RXDK2vhzL._UF1000,1000_QL80_.jpg"
    }
];

// Simulações
const generatedCodes = [
    { bookTitle: "Coraline", author: "Neil Gaiman", cover: "https://m.media-amazon.com/images/I/61IuYdR8loL._UF1000,1000_QL80_.jpg", code: "15838", student: "85474", status: "pending" },
    { bookTitle: "Sherlock Holmes: Um Estudo em Vermelho", author: "Arthur Conan Doyle", cover: "https://m.media-amazon.com/images/I/61GFsO7j0ZL._UF1000,1000_QL80_.jpg", code: "15879", student: "11234", status: "available" },
    { bookTitle: "Os Miseráveis", author: "Victor Hugo", cover: "https://m.media-amazon.com/images/I/71L28YvPobL.jpg", code: "15880", student: "45678", status: "pending" },
    { bookTitle: "As Crônicas de Nárnia", author: "C. S. Lewis", cover: "https://m.media-amazon.com/images/I/71yJLhQekBL._UF894,1000_QL80_.jpg", code: "15881", student: "98765", status: "available" },
    { bookTitle: "Duna", author: "Frank Herbert", cover: "https://intrinseca.com.br/wp-content/uploads/2025/04/CAPA-Duna-G.jpg", code: "15882", student: "12345", status: "pending" }
];

const activeLoans = [
    { bookTitle: "O Hobbit", author: "J.R.R. Tolkien", cover: "https://m.media-amazon.com/images/I/91M9xPIf10L.jpg", code: "15886", date: "24/10", fine: "R$ 1,00" },
    { bookTitle: "A Revolução dos Bichos", author: "George Orwell", cover: "https://images.dlivros.org/George-Orwell/revolucao-bichos-george-orwell_large.webp", code: "15887", date: "26/11", fine: "N/A" },
    { bookTitle: "O Nome do Vento", author: "Patrick Rothfuss", cover: "https://m.media-amazon.com/images/I/81CGmkRG9GL.jpg", code: "15883", date: "04/12", fine: "N/A" },
    { bookTitle: "Cem Anos de Solidão", author: "Gabriel García Márquez", cover: "https://m.media-amazon.com/images/I/817esPahlrL.jpg", code: "15884", date: "15/11", fine: "R$ 0,50" },
    { bookTitle: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTqKZ3yThwD8LVzlCnxtmheV8AD6sDepyTWw&s", code: "15885", date: "29/11", fine: "N/A" }
];

// Variáveis globais
let books = initialBooks.slice();
let currentAction = null;

// Chave para armazenar a senha no localStorage
const PASSWORD_KEY = "librarian_password";
const LOGGED_IN_KEY = "librarian_logged_in";

// Funções utilitárias
const $ = id => document.getElementById(id);

// Sistema de Login
function initializeLoginSystem() {
    const existingPassword = localStorage.getItem(PASSWORD_KEY);
    if (!existingPassword) {
        localStorage.setItem(PASSWORD_KEY, "biblioteca123");
    }

    const isLoggedIn = localStorage.getItem(LOGGED_IN_KEY) === "true";
    if (isLoggedIn) {
        showMainContent();
    } else {
        showLoginScreen();
    }

    const loginForm = $("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            handleLogin();
        });
    }
}

function handleLogin() {
    const passwordInput = $("password");
    const errorDiv = $("login-error");
    if (!passwordInput || !errorDiv) return;

    const enteredPassword = passwordInput.value;
    const storedPassword = localStorage.getItem(PASSWORD_KEY);

    if (enteredPassword === storedPassword) {
        localStorage.setItem(LOGGED_IN_KEY, "true");
        showMainContent();
    } else {
        errorDiv.style.display = "block";
        passwordInput.value = "";
        passwordInput.focus();
    }
}

function showLoginScreen() {
    const loginScreen = $("login-screen");
    const mainContent = $("main-content");

    if (loginScreen) loginScreen.style.display = "flex";
    if (mainContent) mainContent.style.display = "none";

    const passwordInput = $("password");
    if (passwordInput) {
        passwordInput.value = "";
        passwordInput.type = "password";
    }

    const errorDiv = $("login-error");
    if (errorDiv) errorDiv.style.display = "none";

    // Adiciona o listener para o toggle de senha AQUI (CORRIGIDO)
    const toggleBtn = $("togglePassword");
    if (toggleBtn) {
        // Remove listener antigo para evitar duplicatas, se houver
        toggleBtn.removeEventListener("click", togglePasswordVisibility);
        toggleBtn.addEventListener("click", togglePasswordVisibility);
    }
}

// ===============================================
// FUNÇÃO PARA MOSTRAR/OCULTAR SENHA (CORRIGIDA)
// ===============================================
function togglePasswordVisibility() {
    const passwordInput = $("password");
    const toggleIcon = $("togglePassword"); // O ID está no próprio ícone <i>

    if (passwordInput && toggleIcon) {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleIcon.className = "fas fa-eye-slash"; // Ícone de olho cortado
        } else {
            passwordInput.type = "password";
            toggleIcon.className = "fas fa-eye"; // Ícone de olho normal
        }
    }
}

function showMainContent() {
    const loginScreen = $("login-screen");
    const mainContent = $("main-content");

    if (loginScreen) loginScreen.style.display = "none";
    if (mainContent) mainContent.style.display = "block";

    initializeApplication();
    setupLogoutButton();
}

function isLoggedIn() {
    return localStorage.getItem(LOGGED_IN_KEY) === "true";
}

function logout() {
    if (confirm("Deseja realmente sair do sistema?")) {
        localStorage.removeItem(LOGGED_IN_KEY);
        showLoginScreen();
        alert("Você saiu do sistema com sucesso!");
    }
}

// Modais
function openAddBookForm() {
    $("addBookModal").style.display = "flex";
}

function closeAddBookForm() {
    $("addBookModal").style.display = "none";
    $("addBookForm").reset();
    $("image-preview").style.display = "none";
}

function openEditBookForm(bookId) {
    if (!isLoggedIn()) return showLoginScreen();

    const book = books.find(b => b.id === bookId);
    if (!book) return;

    $("edit-id").value = book.id;
    $("edit-title").value = book.title;
    $("edit-author").value = book.author;
    $("edit-year").value = book.year;
    $("edit-description").value = book.description;
    $("edit-genre").value = book.genre;
    $("edit-quantity").value = book.quantity;

    const editPreview = $("edit-image-preview");
    const editImage = $("edit-preview-image");
    if (book.cover) {
        editImage.src = book.cover;
        editPreview.style.display = "block";
    } else {
        editPreview.style.display = "none";
    }
    $("editBookModal").style.display = "flex";
}

function closeEditBookForm() {
    $("editBookModal").style.display = "none";
    $("editBookForm").reset();
    $("edit-image-preview").style.display = "none";
}

function openConfirmModal(title, message, action) {
    $("confirm-title").textContent = title;
    $("confirm-message").textContent = message;
    currentAction = action;
    $("confirmModal").style.display = "flex";
}

function closeConfirmModal() {
    $("confirmModal").style.display = "none";
    currentAction = null;
}

function confirmAction() {
    if (typeof currentAction === "function") currentAction();
    closeConfirmModal();
}

// Lógica de Empréstimos
function confirmCode(code) {
    if (!isLoggedIn()) return showLoginScreen();

    const codeIndex = generatedCodes.findIndex(c => c.code === code);
    if (codeIndex === -1) return alert("Erro: Código de empréstimo não encontrado.");

    const confirmedCode = generatedCodes.splice(codeIndex, 1)[0];
    const today = new Date();
    const formattedDate = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}`;

    const newLoan = { ...confirmedCode, date: formattedDate, fine: "N/A" };
    delete newLoan.student; // Remove student info after loan is active if desired
    delete newLoan.status;

    activeLoans.unshift(newLoan);

    const bookIndex = books.findIndex(b => (b.title || "").toLowerCase().trim() === (confirmedCode.bookTitle || "").toLowerCase().trim());
    if (bookIndex !== -1) {
        books[bookIndex].quantity -= 1;
    }

    renderBooks();
    renderGeneratedCodes();
    renderActiveLoans();
    alert(`Empréstimo do livro "${confirmedCode.bookTitle}" (Cód: ${code}) CONFIRMADO!`);
}

function receiveLoan(code) {
    if (!isLoggedIn()) return showLoginScreen();

    openConfirmModal("Confirmar Devolução", `Confirmar a devolução do empréstimo Cód: ${code}?`, () => {
        const loanIndex = activeLoans.findIndex(l => l.code === code);
        if (loanIndex === -1) return alert("Erro: Empréstimo ativo não encontrado.");

        const receivedLoan = activeLoans.splice(loanIndex, 1)[0];
        const bookIndex = books.findIndex(b => (b.title || "").toLowerCase().trim() === (receivedLoan.bookTitle || "").toLowerCase().trim());

        if (bookIndex !== -1) {
            books[bookIndex].quantity += 1;
        }

        renderBooks();
        renderActiveLoans();
        alert(`Devolução do livro "${receivedLoan.bookTitle}" (Cód: ${code}) RECEBIDA!`);
    });
}

// ===============================================
// FUNÇÃO PARA VERIFICAR STATUS DO LIVRO (NOVO)
// ===============================================
function updateBookStatus(bookTitle) {
    const titleLower = (bookTitle || "").toLowerCase().trim();
    const isLoaned = activeLoans.some(loan => (loan.bookTitle || "").toLowerCase().trim() === titleLower);
    const isPending = generatedCodes.some(code => (code.bookTitle || "").toLowerCase().trim() === titleLower);
    return isLoaned || isPending;
}

// Preview de imagem
function handleImagePreview(inputId, previewId, imageId) {
    const input = $(inputId);
    input.addEventListener("change", function () {
        const file = this.files && this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                $(imageId).src = reader.result;
                $(previewId).style.display = "block";
            };
            reader.readAsDataURL(file);
        }
    });
}

// Manipulação de livros
function deleteBook(bookId) {
    if (!isLoggedIn()) return showLoginScreen();
    openConfirmModal("Confirmar Exclusão", "Tem certeza que deseja excluir este livro?", () => {
        books = books.filter(b => b.id !== bookId);
        renderBooks();
        alert("Livro excluído com sucesso!");
    });
}

// Renderização
function renderBooks(booksToRender = books) {
    const booksGrid = $("librarian-catalog");
    booksGrid.innerHTML = "";

    if (booksToRender.length === 0) {
        booksGrid.innerHTML = `<p class="empty-message">Nenhum livro encontrado.</p>`;
        return;
    }

    booksToRender.forEach(book => {
        const safeGenre = book.genre ? (book.genre.charAt(0).toUpperCase() + book.genre.slice(1)) : "";
        const isLoaned = updateBookStatus(book.title);

        let statusText, statusColor;
        if (isLoaned) {
            statusText = "Emprestado";
            statusColor = "orange";
        } else if (book.quantity > 0) {
            statusText = "Disponível";
            statusColor = "green";
        } else {
            statusText = "Esgotado";
            statusColor = "red";
        }

        const bookCard = document.createElement("div");
        bookCard.className = "book-card";
        bookCard.innerHTML = `
            <div class="book-cover"><img src="${book.cover}" alt="${book.title}"></div>
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>Autor: ${book.author}</p>
                <p>Ano: ${book.year}</p>
                <p>Gênero: ${safeGenre}</p>
                <p>Status: <span style="font-weight: bold; color: ${statusColor};">${statusText}</span></p>
                <p>Qtd: ${book.quantity}</p>
            </div>
            <div class="book-actions">
                <button class="edit-btn" data-id="${book.id}"><i class="fas fa-edit"></i> Editar</button>
                <button class="delete-btn" data-id="${book.id}"><i class="fas fa-trash"></i> Excluir</button>
            </div>`;
        booksGrid.appendChild(bookCard);
    });

    booksGrid.querySelectorAll(".edit-btn").forEach(btn => btn.addEventListener("click", () => openEditBookForm(Number(btn.dataset.id))));
    booksGrid.querySelectorAll(".delete-btn").forEach(btn => btn.addEventListener("click", () => deleteBook(Number(btn.dataset.id))));
}

function renderGeneratedCodes() {
    const codesList = $("generated-codes-list");
    codesList.innerHTML = "";

    if (generatedCodes.length === 0) {
        codesList.innerHTML = `<p class="empty-message">Nenhum código de empréstimo pendente.</p>`;
        return;
    }

    generatedCodes.forEach(code => {
        const codeCard = document.createElement("div");
        codeCard.className = "code-card";
        codeCard.innerHTML = `
            <img src="${code.cover}" alt="Capa do livro ${code.bookTitle}">
            <div class="code-info">
                <p>${code.bookTitle}</p>
                <p class="author">${code.author}</p>
            </div>
            <div class="code-details code-status-${code.status}">
                <p>Código: <span>${code.code}</span></p>
                <p>Aluno: <span>${code.student}</span></p>
            </div>
            <button class="code-confirm-btn" data-code="${code.code}">Confirmar</button>`;
        codesList.appendChild(codeCard);
    });

    codesList.querySelectorAll(".code-confirm-btn").forEach(btn => btn.addEventListener("click", () => confirmCode(btn.dataset.code)));
}

function renderActiveLoans() {
    const loansList = $("generated-loans-list");
    loansList.innerHTML = "";

    if (activeLoans.length === 0) {
        loansList.innerHTML = `<p class="empty-message">Nenhum empréstimo ativo no momento.</p>`;
        return;
    }

    activeLoans.forEach(loan => {
        const statusClass = loan.fine && loan.fine !== "N/A" ? "pending" : "available";
        const loanCard = document.createElement("div");
        loanCard.className = "code-card";
        loanCard.innerHTML = `
            <img src="${loan.cover}" alt="Capa do livro ${loan.bookTitle}">
            <div class="code-info">
                <p>${loan.bookTitle}</p>
                <p class="author">${loan.author}</p>
            </div>
            <div class="code-details code-status-${statusClass}">
                <p>Código: <span>${loan.code}</span></p>
                <p>Data: <span>${loan.date}</span></p>
                ${loan.fine && loan.fine !== "N/A" ? `<p>Multa: <span>${loan.fine}</span></p>` : ""}
            </div>
            <button class="code-received-btn" data-code="${loan.code}">Recebido</button>`;
        loansList.appendChild(loanCard);
    });

    loansList.querySelectorAll(".code-received-btn").forEach(btn => btn.addEventListener("click", () => receiveLoan(btn.dataset.code)));
}

// Inicialização da Aplicação
function initializeApplication() {
    handleImagePreview("cover-image", "image-preview", "preview-image");
    handleImagePreview("edit-cover-image", "edit-image-preview", "edit-preview-image");
    renderBooks();
    renderGeneratedCodes();
    renderActiveLoans();
    setupAllEventListeners();
}

function setupLogoutButton() {
    const profileIcon = document.querySelector('.profile-icon');
    if (profileIcon && isLoggedIn()) {
        profileIcon.id = "logout-btn";
        profileIcon.title = "Sair do Sistema";
        profileIcon.innerHTML = '<i class="fas fa-sign-out-alt"></i>';
        profileIcon.style.cursor = "pointer";
        profileIcon.onclick = logout;
    }
}

function setupAllEventListeners() {
    $("addBookForm").addEventListener("submit", handleAddBookSubmit);
    $("editBookForm").addEventListener("submit", handleEditBookSubmit);

    // Eventos para fechar modais
    window.addEventListener("click", (event) => {
        if (event.target.classList.contains("modal")) {
            closeAddBookForm();
            closeEditBookForm();
            closeConfirmModal();
        }
    });

    setupSearchSystem();
}

function handleAddBookSubmit(e) {
    e.preventDefault();
    if (!isLoggedIn()) return showLoginScreen();

    const coverFile = $("cover-image").files[0];
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title: $("title").value,
        author: $("author").value,
        year: parseInt($("year").value, 10),
        description: $("description").value,
        genre: $("genre").value,
        quantity: parseInt($("quantity").value, 10),
        cover: coverFile ? URL.createObjectURL(coverFile) : "imagens/default-book.jpg"
    };

    books.push(newBook);
    renderBooks();
    closeAddBookForm();
    alert("Livro adicionado com sucesso!");
}

function handleEditBookSubmit(e) {
    e.preventDefault();
    if (!isLoggedIn()) return showLoginScreen();

    const bookId = Number($("edit-id").value);
    const bookIndex = books.findIndex(b => b.id === bookId);
    if (bookIndex === -1) return;

    const editCoverFile = $("edit-cover-image").files[0];
    const book = books[bookIndex];
    book.title = $("edit-title").value;
    book.author = $("edit-author").value;
    book.year = parseInt($("edit-year").value, 10);
    book.description = $("edit-description").value;
    book.genre = $("edit-genre").value;
    book.quantity = parseInt($("edit-quantity").value, 10);
    if (editCoverFile) book.cover = URL.createObjectURL(editCoverFile);

    renderBooks();
    closeEditBookForm();
    alert("Livro atualizado com sucesso!");
}

function setupSearchSystem() {
    const searchInput = $("search-input");
    const searchButton = $("search-button");

    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (!searchTerm) return renderBooks(books);

        const filteredBooks = books.filter(book =>
            (book.title || "").toLowerCase().includes(searchTerm) ||
            (book.author || "").toLowerCase().includes(searchTerm) ||
            (book.genre || "").toLowerCase().includes(searchTerm)
        );
        renderBooks(filteredBooks);
    };

    searchButton.addEventListener("click", performSearch);
    searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") performSearch();
        if (searchInput.value.trim() === "") renderBooks(books); // Limpa busca se o campo estiver vazio
    });
}

// Evento principal que inicia tudo
document.addEventListener("DOMContentLoaded", initializeLoginSystem);