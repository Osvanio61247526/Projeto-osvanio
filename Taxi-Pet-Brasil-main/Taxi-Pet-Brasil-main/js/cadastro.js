document.addEventListener("DOMContentLoaded", function() {
    const formCadastro = document.getElementById("formCadastro");
    const inputCpf = document.getElementById("cpf");
    const inputWhatsapp = document.getElementById("whatsapp");

    // 1. Máscara automática para CPF (000.000.000-00)
    if (inputCpf) {
        inputCpf.addEventListener("input", function(e) {
            let valor = e.target.value.replace(/\D/g, "");
            if (valor.length > 11) valor = valor.slice(0, 11);
            
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
            valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
            
            e.target.value = valor;
        });
    }

    // 2. Máscara automática para WhatsApp ((61) 99999-9999)
    if (inputWhatsapp) {
        inputWhatsapp.addEventListener("input", function(e) {
            let valor = e.target.value.replace(/\D/g, "");
            if (valor.length > 11) valor = valor.slice(0, 11);
            
            valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
            valor = valor.replace(/(\d)(\d{4})$/, "$1-$2");
            
            e.target.value = valor;
        });
    }

    // 3. Envio e validação do formulário
    if (formCadastro) {
        formCadastro.addEventListener("submit", function(evento) {
            evento.preventDefault();

            // Captura os dados do Tutor
            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const cpf = inputCpf.value.trim();
            const whatsapp = inputWhatsapp.value.trim();
            const senha = document.getElementById("senha").value;
            const confirmaSenha = document.getElementById("confirma-senha").value;

            // Validações do Tutor
            if (cpf.length < 14) {
                alert("Por favor, preencha o CPF completo com 11 números.");
                inputCpf.focus();
                return;
            }

            if (senha.length < 6) {
                alert("A senha deve ter no mínimo 6 caracteres.");
                document.getElementById("senha").focus();
                return;
            }

            if (senha !== confirmaSenha) {
                alert("As senhas digitadas não conferem!");
                document.getElementById("confirma-senha").focus();
                return;
            }

            // Captura os dados do Primeiro Pet
            const nomePet = document.getElementById("nome-pet").value.trim();
            const especiePet = document.getElementById("especie-pet").value.trim();
            const temperamentoPet = document.getElementById("temperamento-pet").value.trim();
            const portePet = document.getElementById("porte-pet").value;
            const observacoesPet = document.getElementById("observacoes-pet").value.trim();

            // NOVA VALIDAÇÃO: Obriga a preencher os dados do pet antes de concluir
            if (!nomePet || !especiePet || !temperamentoPet || !portePet) {
                alert("Para concluir o cadastro, é obrigatório preencher todos os dados do seu primeiro pet!");
                document.getElementById("nome-pet").focus();
                return;
            }

            const primeiroPet = {
                nome: nomePet,
                especie: especiePet,
                temperamento: temperamentoPet,
                porte: portePet,
                observacoes: observacoesPet
            };

            const dadosTutor = {
                nome: nome,
                email: email,
                cpf: cpf,
                whatsapp: whatsapp,
                senha: senha
            };

            // Salva Tutor, Pet e ativa a sessão
            localStorage.setItem("usuarioTaxiPet", JSON.stringify(dadosTutor));
            localStorage.setItem("meusPets", JSON.stringify([primeiroPet]));
            localStorage.setItem("usuarioLogado", email);

            alert("Cadastro do tutor e do pet realizado com sucesso!");
            window.location.href = "contaPet.html";
        });
    }
});
