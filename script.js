// Selecionando elementos do DOM (Aula 16)
const card = document.getElementById('card-principal');
const btnCor = document.getElementById('btn-cor');
const btnReset = document.getElementById('btn-reset');

// Adicionando Evento de Clique (Aula 16)
btnCor.addEventListener('click', function() {
    // Usando Lógica Simples (Aula 15) para alternar classes
    card.classList.add('card-alternativo');
    card.querySelector('h1').innerText = "Estilo Alterado!";
});

btnReset.addEventListener('click', function() {
    card.classList.remove('card-alternativo');
    card.querySelector('h1').innerText = "Explorando o Front-end";
});