document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const idLanchonete = params.get('id');
    const campusSelecionado = params.get('campus');

    const cardsContainer = document.getElementById('divCards');
    console.log("OLAAAAAAA 1")
    fetch('http://localhost:3000/lanchonetes')
        .then(response => response.json())
        .then(data => {
            const lanchonetes = data;

            if (!Array.isArray(lanchonetes)) {
                throw new Error("Formato de dados inválido.");
            }

            cardsContainer.innerHTML = '';

            if (idLanchonete == 0 && campusSelecionado) {
                const lanchonetesDoCampus = lanchonetes.filter(l => l.campus === campusSelecionado);

                if (lanchonetesDoCampus.length === 0) {
                    cardsContainer.innerHTML = `<p class="text-white">Nenhuma lanchonete encontrada para o campus ${campusSelecionado}.</p>`;
                    return;
                }

                lanchonetesDoCampus.forEach(lanchonete => {
                    const titulo = document.createElement("h3");
                    titulo.className = "text-white mt-4 w-100";
                    titulo.textContent = lanchonete.nome;
                    cardsContainer.appendChild(titulo);

                    lanchonete.itens.forEach(item => {
                        const estiloIndisponivel = !item.disponivel ? 'style="filter: opacity(40%);"' : '';
                        const botaoDesabilitado = !item.disponivel ? 'disabled' : '';

                        const cardHTML = `
                            <div class="m-0 p-1 mt-2 col-md-3 col-sm-6 col-xs-8 d-flex">
                                <div class="card h-100 w-100 shadow-sm" ${estiloIndisponivel}>
                                    <a href="#" data-bs-toggle="modal" data-bs-target="#modalExemplo" data-id="${item.id}">
                                        <img src="${item.imagem}" class="card-img-top" alt="${item.titulo}">
                                    </a>
                                    <div class="card-body text-center d-flex flex-column">
                                        <h5 class="card-title">${item.titulo}</h5>
                                        <div class="mt-auto d-flex justify-content-between align-items-center pt-2">
                                            <span class="fw-bold">${item.valor}</span>
                                            <button ${botaoDesabilitado} type="button" class="btn btn-outline-secondary btn-sm">Adicionar ao carrinho</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `;

                        cardsContainer.innerHTML += cardHTML;
                    });
                });

            } else {
                // Modo normal: mostrar uma única lanchonete
                const lanchoneteSelecionada = lanchonetes.find(l => l.id == idLanchonete);
                console.log(lanchoneteSelecionada.itens)
                const titulo = document.createElement("h3");
                titulo.className = "text-white mt-4 w-100";
                titulo.textContent = lanchoneteSelecionada.nome;
                cardsContainer.appendChild(titulo);

                lanchoneteSelecionada.itens.forEach(item => {
                    const estiloIndisponivel = !item.disponivel ? 'style="filter: opacity(40%);"' : '';
                    const botaoDesabilitado = !item.disponivel ? 'disabled' : '';

                    const cardHTML = `
                        <div class="m-0 p-1 mt-2 col-md-3 col-sm-6 col-xs-8 d-flex">
                            <div class="card h-100 w-100 shadow-sm" ${estiloIndisponivel}>
                                <a href="#" data-bs-toggle="modal" data-bs-target="#modalExemplo" data-id="${item.id}">
                                    <img src="${item.imagem}" class="card-img-top" alt="${item.titulo}">
                                </a>
                                <div class="card-body text-center d-flex flex-column">
                                    <h5 class="card-title">${item.titulo}</h5>
                                    <div class="mt-auto d-flex justify-content-between align-items-center pt-2">
                                        <span class="fw-bold">${item.valor}</span>
                                        <button ${botaoDesabilitado} type="button" class="btn btn-outline-secondary btn-sm">Adicionar ao carrinho</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;

                    cardsContainer.innerHTML += cardHTML;
                });
            }
        })
        .catch(error => {
            console.error('Erro ao buscar ou processar os dados:', error);
        });
});
