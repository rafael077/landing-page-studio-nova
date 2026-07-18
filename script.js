const form = document.getElementById("contactForm");
const mensagemRetorno = document.getElementById("mensagemRetorno");
const buscarCepButton = document.getElementById("buscarCep");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    mensagemRetorno.textContent = "Preencha todos os campos antes de enviar.";
    return;
  }

  mensagemRetorno.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
  form.reset();
});

buscarCepButton.addEventListener("click", async () => {
  const cepInput = document.getElementById("cep");
  const cep = cepInput.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    mensagemRetorno.textContent = "Digite um CEP com 8 dígitos.";
    return;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      mensagemRetorno.textContent = "CEP não encontrado.";
      return;
    }

    document.getElementById("logradouro").value = data.logradouro || "";
    document.getElementById("bairro").value = data.bairro || "";
    document.getElementById("cidade").value = data.localidade || "";
    document.getElementById("estado").value = data.uf || "";
    mensagemRetorno.textContent = "CEP encontrado com sucesso!";
  } catch (error) {
    mensagemRetorno.textContent = "Não foi possível buscar o CEP.";
  }
});
