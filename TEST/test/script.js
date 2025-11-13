// script.js
function openModal(modalId) {
    // Pega o elemento pelo ID (ex: 'loginModal')
    document.getElementById(modalId).style.display = "block";
}

function closeModal(modalId) {
    // Pega o elemento pelo ID e esconde
    document.getElementById(modalId).style.display = "none";
}

// Opcional: Fechar o balão se o usuário clicar fora dele
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
}