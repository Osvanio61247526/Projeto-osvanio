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

    // 3. Desenha SOMENTE os cartões dos pets do usuário (mantendo o estilo azul do seu CSS)
    function renderizarPets() {
        const petsSalvos = JSON.parse(localStorage.getItem("meusPets")) || [];
        listaPetsContainer.innerHTML = "";

        petsSalvos.forEach(function(pet, index) {
            const card = document.createElement("div");
            card.className = "pet-item-card";
            card.style.cssText = "border: 1px solid #ddd; padding: 15px; border-radius: 6px; margin-bottom: 15px; position: relative;";

            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div class="pet-avatar" style="font-size: 30px; margin-bottom: 10px;"></div>
                    <button onclick="removerPet(${index})" title="Remover Pet" style="background: rgba(255,255,255,0.2); border: none; color: #fff; padding: 5px 8px; border-radius: 4px; cursor: pointer;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
                <div class="pet-details">
                    <h4 style="margin: 0 0 5px 0; font-size: 18px;">${pet.nome}</h4>
                    <p style="margin: 3px 0;"><strong>Espécie/Raça:</strong> ${pet.especie}</p>
                    <p style="margin: 3px 0;"><strong>Porte:</strong> ${pet.porte}</p>
                    <p style="margin: 3px 0;"><strong>Temperamento:</strong> ${pet.temperamento}</p>
                    <p style="margin: 3px 0;"><strong>Alertas:</strong> ${pet.observacoes || "Nenhum"}</p>
                    <span class="badge-status" style="background-color: #28a745; color: white; padding: 2px 6px; border-radius: 4px; font-size: 12px; display: inline-block; margin-top: 8px;">Ativo</span>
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
