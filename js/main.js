
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// FORMULÁRIO DE CONTATO
const formulario = document.querySelector('.formulario-container form');

if (formulario) {
    formulario.addEventListener('submit', (event) => {
        event.preventDefault();

        const email = document.querySelector('#email').value;

        if (!email.includes('@') || !email.includes('.')) {
            alert('Digite um e-mail válido!');
            return;
        }

        alert('Mensagem enviada com sucesso!');
        formulario.reset();
    });
}

// LOGIN
const loginForm = document.querySelector('.login-form');

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        alert('Login realizado com sucesso!');
    });
}

// CADASTRO
const cadastroForm = document.querySelector('.cadastro-form');

if (cadastroForm) {
    cadastroForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const senha = document.querySelector('#senha').value;
        const confirmarSenha = document.querySelector('#confirmar-senha').value;

        if (senha !== confirmarSenha) {
            alert('As senhas não são iguais!');
            return;
        }

        alert('Cadastro realizado com sucesso!');
        cadastroForm.reset();
    });
}

const botoesSenha = document.querySelectorAll('.mostrar-senha');

botoesSenha.forEach((botao) => {
    botao.addEventListener('click', () => {

        const campo = botao.parentElement.querySelector('input');

        if (campo.type === 'password') {
            campo.type = 'text';
            botao.textContent = 'Ocultar senha';
        } else {
            campo.type = 'password';
            botao.textContent = 'Mostrar senha';
        }

    });
});

const botoesPlay = document.querySelectorAll('.play-button');

botoesPlay.forEach((botao) => {
    botao.addEventListener('click', () => {

        const controles = botao.parentElement.querySelector('.video-controles span');

        if (botao.textContent === '▶') {
            botao.textContent = 'Ⅱ';
            controles.textContent = 'Ⅱ';
        } else {
            botao.textContent = '▶';
            controles.textContent = '▶';
        }

    });
});