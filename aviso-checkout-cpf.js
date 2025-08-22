document.addEventListener("DOMContentLoaded", function () {
  const interval = setInterval(() => {
    const cpfField = document.querySelector('input[name="cpf"]');

    if (cpfField) {
      if (!document.querySelector("#aviso-cpf")) {
        const aviso = document.createElement("div");
        aviso.id = "aviso-cpf";
        aviso.innerText = "⚠️ Digite o CPF corretamente para evitar problemas no pedido.";
        aviso.style.color = "red";
        aviso.style.fontSize = "14px";
        cpfField.insertAdjacentElement("afterend", aviso);
      }
      clearInterval(interval);
    }
  }, 500);
});
