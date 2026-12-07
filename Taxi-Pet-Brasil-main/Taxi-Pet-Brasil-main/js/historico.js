document.addEventListener("DOMContentLoaded", function() {
    const boasVindasTutor = document.getElementById("boasVindasTutor");
    const dadosContatoTutor = document.getElementById("dadosContatoTutor");
    const listaHistoricoContainer = document.getElementById("listaHistoricoContainer");
    const filtroStatus = document.getElementById("filtroStatus");
    const btnSair = document.getElementById("btnSair");

    // 1. Verifica sessão e pet cadastrado (mesma trava de segurança de contaPet.html)
    const dadosTutor = JSON.parse(localStorage.getItem("usuarioTaxiPet"));
    const listaPets = JSON.parse(localStorage.getItem("meusPets")) || [];
    let emailLogado = localStorage.getItem("usuarioLogado");

    if (!emailLogado && dadosTutor && dadosTutor.email) {
        emailLogado = dadosTutor.email;
        localStorage.setItem("usuarioLogado", emailLogado);
    }

    if (!emailLogado) {
        alert("Você precisa fazer login ou se cadastrar primeiro!");
        window.location.href = "login.html";
        return;
    }

    if (listaPets.length === 0) {
        alert("Você precisa cadastrar pelo menos um pet antes de acessar sua conta!");
        window.location.href = "cadastro.html";
        return;
    }

    // 2. Preenche os dados do Tutor na barra lateral
    if (dadosTutor && dadosTutor.email === emailLogado) {
        boasVindasTutor.innerText = dadosTutor.nome;
        dadosContatoTutor.innerText = dadosTutor.email;
    } else {
        boasVindasTutor.innerText = "Tutor";
        dadosContatoTutor.innerText = emailLogado;
    }

    // 3. Renderiza as corridas salvas no localStorage ("historicoCorridas")
    function renderizarHistorico(filtro = "todos") {
        const corridasSalvas = JSON.parse(localStorage.getItem("historicoCorridas")) || [];
        listaHistoricoContainer.innerHTML = "";

        const corridasFiltradas = filtro === "todos" 
            ? corridasSalvas 
            : corridasSalvas.filter(c => c.status === filtro);

        if (corridasFiltradas.length === 0) {
            listaHistoricoContainer.innerHTML = `
                <div style="text-align: center; padding: 40px 20px; background: #f8fbfd; border: 1px dashed #d0e4f5; border-radius: 8px; color: #666;">
                    <i class="fa-solid fa-route" style="font-size: 36px; color: #07a0cf; margin-bottom: 10px;"></i>
                    <p style="margin: 0 0 12px 0; font-size: 16px;">Nenhuma corrida encontrada no seu histórico.</p>
                    <a href="agendamento.html" style="color: #07a0cf; font-weight: bold; text-decoration: none;">Agendar minha primeira viagem &rarr;</a>
                </div>
            `;
            return;
        }

        corridasFiltradas.forEach(function(corrida, index) {
            let corBadge = "#28a745"; // Verde (Concluída)
            if (corrida.status === "Agendada") corBadge = "#07a0cf"; // Azul
            if (corrida.status === "Cancelada") corBadge = "#dc3545"; // Vermelho

            const item = document.createElement("div");
            item.style.cssText = "border: 1px solid #d0e4f5; border-left: 5px solid " + corBadge + "; background-color: #ffffff; padding: 18px; border-radius: 6px; box-shadow: 0 2px 6px rgba(0,0,0,0.04); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;";

            // Botão extra para cancelar caso a corrida ainda esteja "Agendada"
            const botaoCancelar = corrida.status === "Agendada" 
                ? `<button onclick="cancelarCorrida(${index})" style="margin-top: 8px; background: none; border: 1px solid #dc3545; color: #dc3545; padding: 4px 10px; border-radius: 4px; font-size: 12px; cursor: pointer;">Cancelar Corrida</button>` 
                : "";

            item.innerHTML = `
                <div style="flex: 1; min-width: 240px;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                        <span style="background-color: ${corBadge}; color: #fff; padding: 3px 8px; border-radius: 4px; font-size: 12px; font-weight: bold;">${corrida.status}</span>
                        <span style="color: #666; font-size: 13px;"><i class="fa-regular fa-calendar"></i> ${corrida.data} às ${corrida.horario}</span>
                    </div>
                    <p style="margin: 4px 0; font-size: 15px; color: #2c3e50;"><strong><i class="fa-solid fa-paw" style="color: #07a0cf;"></i> Pet:</strong> ${corrida.pet}</p>
                    <p style="margin: 4px 0; font-size: 14px; color: #555;"><strong>Origem:</strong> ${corrida.origem}</p>
                    <p style="margin: 4px 0; font-size: 14px; color: #555;"><strong>Destino:</strong> ${corrida.destino}</p>
                </div>
                <div style="text-align: right; min-width: 120px;">
                    <span style="display: block; font-size: 12px; color: #777;">Valor Total</span>
                    <strong style="font-size: 18px; color: #2c3e50;">${corrida.valor}</strong>
                    <span style="display: block; font-size: 12px; color: #555; margin-top: 4px;">${corrida.pagamento || "Pix / Cartão"}</span>
                    ${botaoCancelar}
                </div>
            `;

            listaHistoricoContainer.appendChild(item);
        });
    }

    // 4. Função global para cancelar uma corrida agendada
    window.cancelarCorrida = function(indice) {
        if (confirm("Deseja realmente cancelar esta corrida agendada?")) {
            const corridasSalvas = JSON.parse(localStorage.getItem("historicoCorridas")) || [];
            if (corridasSalvas[indice]) {
                corridasSalvas[indice].status = "Cancelada";
                localStorage.setItem("historicoCorridas", JSON.stringify(corridasSalvas));
                renderizarHistorico(filtroStatus.value);
            }
        }
    };

    // 5. Atualiza a lista ao mudar o filtro
    if (filtroStatus) {
        filtroStatus.addEventListener("change", function() {
            renderizarHistorico(this.value);
        });
    }

    // 6. Botão Sair da Conta
    if (btnSair) {
        btnSair.addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.removeItem("usuarioLogado");
            window.location.href = "login.html";
        });
    }

    // Carrega o histórico ao abrir a página
    renderizarHistorico();
});
