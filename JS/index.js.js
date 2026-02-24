document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    // Escuta o evento de digitação no campo de input
    searchInput.addEventListener('input', () => {
        // Se houver algum texto digitado (removendo espaços em branco)
        if (searchInput.value.trim().length > 0) {
            searchBtn.classList.add('active'); // Botão fica rosa
            searchBtn.disabled = false;
        } else {
            searchBtn.classList.remove('active'); // Botão fica cinza
            searchBtn.disabled = true;
        }
    });

    // Simula uma busca ao clicar no botão ativo
    searchBtn.addEventListener('click', () => {
        if (searchBtn.classList.contains('active')) {
            alert(`Você pesquisou por: ${searchInput.value}`);
        }
    });
});