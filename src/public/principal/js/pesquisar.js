document.addEventListener('DOMContentLoaded', () => {
    const barraPesquisaContainer = document.getElementById('barra-pesquisa-container');
    const inputBusca = document.getElementById('barraPesquisa');
    const cardsContainer = document.getElementById('divCards');

    const msgNaoEncontrado = document.createElement('p');
    msgNaoEncontrado.className = 'text-white text-center mt-4';
    msgNaoEncontrado.style.display = 'none';
    msgNaoEncontrado.textContent = 'Nenhum item encontrado.';
    
    cardsContainer.parentElement.appendChild(msgNaoEncontrado);

    // Função de filtro
    function aplicarFiltro() {
        const termo = inputBusca.value.toLowerCase().trim();
        let algumItemVisivel = false;

        const colunasDeCards = cardsContainer.querySelectorAll('.col-md-3, .col-sm-6, .col-xs-8');

        colunasDeCards.forEach(coluna => {

            const titulo = coluna.querySelector('.card-title');
            if (titulo) {
                const texto = titulo.textContent.toLowerCase();
                const visivel = texto.includes(termo);
                coluna.style.display = visivel ? 'flex' : 'none';
                if (visivel) algumItemVisivel = true;
            }
        });


        msgNaoEncontrado.style.display = algumItemVisivel ? 'none' : 'block';

        const titulosLanchonete = cardsContainer.querySelectorAll('h3.text-white');
        titulosLanchonete.forEach(titulo => {
            let proximoElemento = titulo.nextElementSibling;
            let mostrarTitulo = false;

            while (proximoElemento && !proximoElemento.matches('h3.text-white')) {
                if (proximoElemento.matches('.col-md-3, .col-sm-6, .col-xs-8') && proximoElemento.style.display !== 'none') {
                    mostrarTitulo = true;
                    break;
                }
                proximoElemento = proximoElemento.nextElementSibling;
            }
            titulo.style.display = mostrarTitulo ? 'block' : 'none';
        });
    }

    const observer = new MutationObserver((mutationsList, observer) => {
        const temCards = cardsContainer.querySelector('.card');
        if (temCards) {
            observer.disconnect();

            barraPesquisaContainer.style.display = 'block';
            inputBusca.addEventListener('input', aplicarFiltro);

            aplicarFiltro();
        }
    });

    observer.observe(cardsContainer, { childList: true, subtree: true });
});