(function () {
  const interval = setInterval(() => {
    const cpfField = document.querySelector('#billingAddress\\.id_number');

    if (cpfField) {
      if (!document.querySelector("#aviso-cpf")) {
        const aviso = document.createElement("div");
        aviso.id = "aviso-cpf";
        aviso.innerText = "⚠️ Digite o CPF corretamente para evitar problemas no pedido.";
        aviso.style.color = "red";
        aviso.style.fontSize = "14px";
        aviso.style.marginTop = "5px";
        cpfField.insertAdjacentElement("afterend", aviso);
      }
      clearInterval(interval);
    }
  }, 500);
})();
