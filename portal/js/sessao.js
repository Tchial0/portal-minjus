(function () {
  var bruto;
  try {
    bruto = sessionStorage.getItem("crbe-sessao");
  } catch (erro) {
    bruto = null;
  }
  if (!bruto) {
    location.replace("login.html");
    return;
  }

  var sessao;
  try {
    sessao = JSON.parse(bruto);
  } catch (erro) {
    try { sessionStorage.removeItem("crbe-sessao"); } catch (ignorar) { /* sessão ilegível */ }
    location.replace("login.html");
    return;
  }
  if (!sessao || typeof sessao.nome !== "string" || !sessao.nome.trim() || /demonstra|amostra|demo@/i.test(sessao.nome + " " + (sessao.email || ""))) {
    try { sessionStorage.removeItem("crbe-sessao"); } catch (ignorar) { /* sessão antiga */ }
    location.replace("login.html");
    return;
  }

  var perfis = {
    servicos: "Serviços da Central",
    declarante: "Declarante da entidade",
    sujeita: "Entidade sujeita"
  };

  function iniciais(nome) {
    var partes = nome.trim().split(/\s+/).filter(Boolean);
    if (!partes.length) return "CR";
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return (partes[0].charAt(0) + partes[partes.length - 1].charAt(0)).toUpperCase();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var topo = document.querySelector(".topo");
    if (!topo || topo.querySelector(".quem")) return;

    var quem = document.createElement("div");
    quem.className = "quem";

    var avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = iniciais(sessao.nome);

    var texto = document.createElement("span");
    var forte = document.createElement("strong");
    forte.textContent = sessao.nome;
    var perfil = document.createElement("span");
    perfil.className = "perfil";
    perfil.textContent = perfis[sessao.perfil] || "Serviços da Central";
    texto.appendChild(forte);
    texto.appendChild(perfil);

    var sair = document.createElement("button");
    sair.type = "button";
    sair.textContent = "Sair";
    sair.setAttribute("aria-label", "Terminar sessão");
    sair.addEventListener("click", function () {
      try { sessionStorage.removeItem("crbe-sessao"); } catch (erro) { /* já fechada */ }
      location.href = "login.html";
    });

    quem.appendChild(avatar);
    quem.appendChild(texto);
    quem.appendChild(sair);
    topo.appendChild(quem);
  });
})();
