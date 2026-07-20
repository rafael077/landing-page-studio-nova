document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");
  const form = document.getElementById("contactForm");
  const message = document.getElementById("mensagemRetorno");
  const cepForm = document.getElementById("cepForm");
  const cepInput = document.getElementById("cepInput");
  const cepResultado = document.getElementById("cepResultado");

  if (form && message) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      message.textContent = `Obrigado, ${nome || "visitante"}! Sua mensagem foi enviada com sucesso.`;
      message.style.color = "var(--primary-dark)";
      form.reset();
    });
  }

  if (cepForm && cepInput && cepResultado) {
    cepForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const cep = cepInput.value.replace(/\D/g, "");
      if (cep.length !== 8) {
        cepResultado.textContent = "Informe um CEP válido com 8 dígitos.";
        return;
      }

      cepResultado.textContent = "Buscando...";
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
          cepResultado.textContent = "CEP não encontrado. Verifique e tente novamente.";
        } else {
          cepResultado.innerHTML = `CEP: <strong>${data.cep}</strong><br />Endereço: ${data.logradouro || "-"}, ${data.bairro || "-"} - ${data.localidade}/${data.uf}`;
        }
      } catch (error) {
        cepResultado.textContent = "Não foi possível buscar o CEP. Tente novamente mais tarde.";
      }
    });
  }

  const toast = document.getElementById("toast");
  const ctaButton = document.getElementById("ctaButton");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("toast-show");
    setTimeout(() => {
      toast.classList.remove("toast-show");
    }, 2800);
  }

  if (ctaButton) {
    ctaButton.addEventListener("click", () => {
      showToast("Vamos juntos para o cardápio da semana! 🌿");
    });
  }

  if (hero) {
    hero.addEventListener("mouseover", () => {
      hero.style.boxShadow = "inset 0 -10px 40px rgba(0,0,0,0.08)";
    });

    hero.addEventListener("mouseout", () => {
      hero.style.boxShadow = "none";
    });
  }
});
