(function () {
  var perfis = {
    servicos: true,
    declarante: true,
    sujeita: true
  };

  function nomeAPartirDoCorreio(email) {
    var valor = String(email || "").trim();
    if (!valor) return "";
    var local = valor.split("@")[0].replace(/[._-]+/g, " ").trim();
    return local;
  }

  function entrar(dados) {
    var perfil = perfis[dados.perfil] ? dados.perfil : "servicos";
    var nome = String(dados.nome || "").trim() || nomeAPartirDoCorreio(dados.email) || "Ana Paula Mendes";
    var email = String(dados.email || "").trim() || "ana.mendes@minjusdh.gov.ao";
    var sessao = { nome: nome, email: email, perfil: perfil };
    sessionStorage.setItem("crbe-sessao", JSON.stringify(sessao));
    location.href = "index.html";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("acesso");
    if (!form) return;

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var dados = new FormData(form);
      entrar({
        nome: dados.get("nome"),
        email: dados.get("email"),
        perfil: dados.get("perfil")
      });
    });

    var atalhos = document.querySelectorAll("[data-entrar]");
    for (var i = 0; i < atalhos.length; i += 1) {
      atalhos[i].addEventListener("click", function () {
        entrar({
          nome: this.getAttribute("data-nome"),
          email: this.getAttribute("data-email"),
          perfil: this.getAttribute("data-entrar")
        });
      });
    }
  });
})();
