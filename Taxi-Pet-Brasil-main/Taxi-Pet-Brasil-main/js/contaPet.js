document.addEventListener("DOMContentLoaded", function() {
    const boasVindasTutor = document.getElementById("boasVindasTutor");
    const dadosContatoTutor = document.getElementById("dadosContatoTutor");
    const listaPetsContainer = document.getElementById("listaPetsContainer");
    const formNovoPet = document.getElementById("formNovoPet");
    const btnSair = document.getElementById("btnSair");
    const btnToggleFormPet = document.getElementById("btnToggleFormPet");
    const boxNovoPet = document.getElementById("boxNovoPet");
 
    // 1. Verifica se o usuário está logado E se possui pelo menos 1 pet cadastrado
    const dadosTutor = JSON.parse(localStorage.getItem("usuarioTaxiPet"));
    const listaPets = JSON.parse(localStorage.getItem("meusPets")) || [];
    let emailLogado = localStorage.getItem("usuarioLogado");
 
    if (!emailLogado && dadosTutor && dadosTutor.email) {
        emailLogado = dadosTutor.email;
        localStorage.setItem("usuarioLogado", emailLogado);
    }
 
    // Bloqueia se não estiver logado
    if (!emailLogado) {
        alert("Você precisa fazer login ou se cadastrar primeiro!");
        window.location.href = "login.html";
        return;
    }
 
    // Bloqueia se não houver nenhum pet cadastrado
    if (listaPets.length === 0) {
        alert("Você precisa cadastrar pelo menos um pet antes de acessar esta página!");
        window.location.href = "cadastro.html";
        return;
    }
 
    // 2. Exibe os dados do Tutor no menu lateral
    if (dadosTutor && dadosTutor.email === emailLogado) {
        boasVindasTutor.innerText = dadosTutor.nome;
        dadosContatoTutor.innerText = dadosTutor.email;
    } else {
        boasVindasTutor.innerText = "Tutor";
        dadosContatoTutor.innerText = emailLogado;
    }
 
    // Abre e fecha o formulário "+ Adicionar Pet"
    if (btnToggleFormPet && boxNovoPet) {
        btnToggleFormPet.addEventListener("click", function() {
            boxNovoPet.style.display = boxNovoPet.style.display === "none" ? "block" : "none";
        });
    }
 
    // 3. Desenha os cartões dos pets com a imagem de Cão ou Gato
    function renderizarPets() {
        const petsSalvos = JSON.parse(localStorage.getItem("meusPets")) || [];
        listaPetsContainer.innerHTML = "";
 
        petsSalvos.forEach(function(pet, index) {
            // Verifica se a espécie digitada é gato ou cão
            const especieTexto = (pet.especie || "").toLowerCase();
            const isGato = especieTexto.includes("gato") || especieTexto.includes("felino") || especieTexto.includes("gata");
            const imgAvatar = isGato ? "img/avatar3.jpg" : "img/avatar1.jpg";
 
            // Destaca o alerta em amarelo se o pet tiver alguma observação
            const htmlAlerta = pet.observacoes
                ? `<div class="pet-alerta"><strong>Alertas:</strong> ${pet.observacoes}</div>`
                : `<p><strong>Alertas:</strong> Nenhum</p>`;
 
            const card = document.createElement("div");
            card.className = "pet-item-card";
 
            card.innerHTML = `
                <div class="pet-avatar">
                    <img src="${imgAvatar}" alt="${pet.nome}">
                </div>
                <div class="pet-details">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h4>${pet.nome}</h4>
                        <button onclick="removerPet(${index})" title="Remover Pet" style="background: #ffebee; border: 1px solid #ffcdd2; color: #c62828; padding: 5px 9px; border-radius: 6px; cursor: pointer;">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                    <p><strong>Espécie/Raça:</strong> ${pet.especie}</p>
                    <p><strong>Porte:</strong> ${pet.porte}</p>
                    <p><strong>Temperamento:</strong> ${pet.temperamento}</p>
                    ${htmlAlerta}
                    <div>
                        <span class="badge-status">Ativo</span>
                    </div>
                </div>
            `;
 
            listaPetsContainer.appendChild(card);
        });
    }
 
    // 4. Adiciona um novo pet à lista salva
    if (formNovoPet) {
        formNovoPet.addEventListener("submit", function(evento) {
            evento.preventDefault();
 
            const novoPet = {
                nome: document.getElementById("novoNomePet").value.trim(),
                especie: document.getElementById("novaEspeciePet").value.trim(),
                temperamento: document.getElementById("novoTemperamentoPet").value.trim(),
                porte: document.getElementById("novoPortePet").value,
                observacoes: document.getElementById("novasObservacoesPet").value.trim()
            };
 
            const listaAtual = JSON.parse(localStorage.getItem("meusPets")) || [];
            listaAtual.push(novoPet);
            localStorage.setItem("meusPets", JSON.stringify(listaAtual));
 
            formNovoPet.reset();
            boxNovoPet.style.display = "none";
            renderizarPets();
            alert(`${novoPet.nome} foi cadastrado com sucesso!`);
        });
    }
 
    // 5. Exclui um pet (mantendo pelo menos 1 obrigatório)
    window.removerPet = function(indice) {
        const listaAtual = JSON.parse(localStorage.getItem("meusPets")) || [];
 
        if (listaAtual.length <= 1) {
            alert("Você precisa manter pelo menos 1 pet cadastrado na sua conta!");
            return;
        }
 
        if (confirm("Tem certeza que deseja remover este pet da sua lista?")) {
            listaAtual.splice(indice, 1);
            localStorage.setItem("meusPets", JSON.stringify(listaAtual));
            renderizarPets();
        }
    };
 
    // 6. Botão Sair da Conta
    if (btnSair) {
        btnSair.addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.removeItem("usuarioLogado");
            window.location.href = "login.html";
        });
    }
 
    renderizarPets();
});
 
 