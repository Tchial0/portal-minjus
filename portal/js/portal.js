function esc(valor) {
  return String(valor == null ? "" : valor).replace(/[&<>"']/g, function (caracter) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[caracter];
  });
}

function norm(valor) {
  return String(valor || "")
    .toLocaleLowerCase("pt")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function textoPesquisa(entidade) {
  const partes = [
    entidade.firma,
    entidade.nif,
    entidade.matricula,
    entidade.sede,
    entidade.provincia,
    entidade.natureza,
    entidade.estadoRegisto,
    entidade.resumo,
    (entidade.palavras || []).join(" "),
    (entidade.socios || []).map(function (socio) { return socio.nome; }).join(" "),
    (entidade.beneficiarios || []).map(function (pessoa) { return pessoa.nome; }).join(" ")
  ];
  return norm(partes.join(" "));
}

function renderNo(no) {
  const filhos = no.filhos && no.filhos.length
    ? "<ol class=\"cadeia\">" + no.filhos.map(renderNo).join("") + "</ol>"
    : "";
  return (
    "<li class=\"no " + esc(no.tipo) + "\">" +
      "<span class=\"marca-no\" aria-hidden=\"true\"></span>" +
      "<div>" +
        "<span class=\"papel\">" + esc(no.papel) + "</span>" +
        "<strong>" + esc(no.nome) + "</strong>" +
        "<span class=\"detalhe\">" + esc(no.detalhe) + "</span>" +
        filhos +
      "</div>" +
    "</li>"
  );
}

function renderCadeia(nos) {
  return "<ol class=\"cadeia\">" + nos.map(renderNo).join("") + "</ol>";
}

function sedesIguais(entidade) {
  return ENTIDADES.filter(function (outra) {
    return outra.sede === entidade.sede;
  });
}

function initConsulta() {
  const parametros = new URLSearchParams(window.location.search);
  const campo = document.getElementById("q");
  const lista = document.getElementById("resultados");
  const titulo = document.getElementById("titulo-resultados");
  if (!campo || !lista) return;

  const termoInicial = parametros.get("q") || "";
  campo.value = termoInicial;

  function desenhar() {
    const termo = norm(campo.value.trim());
    const tokens = termo.split(/\s+/).filter(Boolean);
    const encontrados = ENTIDADES.filter(function (entidade) {
      const haystack = textoPesquisa(entidade);
      return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
    });
    titulo.textContent = termo
      ? encontrados.length + " entidades para «" + campo.value.trim() + "»"
      : "Registos";
    if (!encontrados.length) {
      lista.innerHTML = "<p class=\"vazio\">Nenhum registo corresponde. Tente a firma, o NIF ou a sede.</p>";
      return;
    }
    lista.innerHTML = encontrados.map(function (entidade) {
      return (
        "<a class=\"resultado\" href=\"ficha.html?id=" + esc(entidade.id) + "\">" +
          "<span><strong>" + esc(entidade.firma) + "</strong><small class=\"meta\">NIF " + esc(entidade.nif) + " · " + esc(entidade.natureza) + " · " + esc(entidade.provincia) + "</small></span>" +
          "<span>" + esc(entidade.resumo) + "</span>" +
          "<span class=\"estado " + esc(entidade.tom) + "\">" + esc(entidade.estadoRegisto) + "</span>" +
        "</a>"
      );
    }).join("");
  }

  campo.addEventListener("input", desenhar);
  document.getElementById("form-consulta").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.set("q", campo.value.trim());
    window.history.replaceState({}, "", url);
    desenhar();
  });
  desenhar();
}

function linhaDado(rotulo, valor, autoridade) {
  const classe = autoridade ? " class=\"camada-autoridade\"" : "";
  return "<div" + classe + "><dt>" + esc(rotulo) + "</dt><dd>" + esc(valor) + "</dd></div>";
}

function initFicha() {
  const destino = document.getElementById("ficha");
  if (!destino) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const entidade = entidadePorId(id);
  if (!entidade) {
    destino.innerHTML =
      "<h1>Entidade não encontrada</h1>" +
      "<ul class=\"lista-modulos\">" +
      ENTIDADES.map(function (item) {
        return "<li><a href=\"ficha.html?id=" + esc(item.id) + "\">" + esc(item.firma) + "</a> — " + esc(item.estadoRegisto) + "</li>";
      }).join("") +
      "</ul>";
    return;
  }

  const mesmas = sedesIguais(entidade);
  const notaSede = mesmas.length > 1
      ? "<p class=\"padrao\"><strong>A mesma sede aparece em " + mesmas.length + " entidades.</strong> " +
      mesmas.map(function (item) { return esc(item.firma); }).join(", ") + ".</p>"
    : "";

  const pessoas = entidade.beneficiarios.length
    ? entidade.beneficiarios.map(function (pessoa) {
      return (
        "<article class=\"pessoa-bloco\">" +
          "<h3>" + esc(pessoa.nome) + "</h3>" +
          "<p>" + esc(pessoa.criterio) + "</p>" +
          "<p class=\"meta\">" + esc(pessoa.fundamento) + " · Interesse desde " + esc(pessoa.desde) + "</p>" +
          "<dl class=\"dados\">" +
            linhaDado("Nascimento", pessoa.nascimento) +
            linhaDado("Naturalidade", pessoa.naturalidade) +
            linhaDado("Nacionalidade", pessoa.nacionalidade) +
            linhaDado("Estado civil", pessoa.estadoCivil) +
            linhaDado("País de residência", pessoa.residencia) +
            linhaDado("Documento", pessoa.documento) +
            linhaDado("NIF", pessoa.nif) +
            linhaDado("Cônjuge e regime", pessoa.conjuge, true) +
            linhaDado("Morada", pessoa.morada, true) +
            linhaDado("Emissão do documento", pessoa.emissao, true) +
            linhaDado("Telefone", pessoa.telefone, true) +
            linhaDado("Correio electrónico", pessoa.email, true) +
            linhaDado("Pessoa politicamente exposta", pessoa.ppe, true) +
          "</dl>" +
        "</article>"
      );
    }).join("")
    : "<p>Não há beneficiário efectivo registado. " + esc(entidade.crbeAcrescenta) + "</p>";

  const declarante = entidade.declarante
    ? "<div class=\"camada-autoridade bloco\"><h2>Declarante</h2><dl class=\"dados\">" +
      linhaDado("Nome", entidade.declarante.nome) +
      linhaDado("Qualidade", entidade.declarante.qualidade) +
      linhaDado("NIF", entidade.declarante.nif) +
      linhaDado("Domicílio", entidade.declarante.domicilio) +
      linhaDado("Cédula", entidade.declarante.cedula) +
      linhaDado("Poderes", entidade.declarante.poderes) +
      "</dl></div>"
    : "";

  destino.innerHTML =
    "<div class=\"ficha-topo\">" +
      "<div>" +
        "<p class=\"meta\"><a href=\"consulta.html\">Consulta</a> · " + esc(entidade.canal) + "</p>" +
        "<h1>" + esc(entidade.firma) + "</h1>" +
        "<p class=\"estado " + esc(entidade.tom) + "\">" + esc(entidade.estadoRegisto) + "</p>" +
      "</div>" +
      "<div class=\"interruptor\">" +
        "<button type=\"button\" id=\"vista\" aria-pressed=\"false\">Ver camada da autoridade</button>" +
        "<span class=\"meta\" id=\"vista-nota\">Vista pública, artigo 29.º</span>" +
      "</div>" +
    "</div>" +
    "<div class=\"grelha-ficha\">" +
      "<section class=\"painel\">" +
        "<h2>Entidade</h2>" +
        "<dl class=\"dados\">" +
          linhaDado("NIF", entidade.nif) +
          linhaDado("Matrícula", entidade.matricula) +
          linhaDado("Natureza", entidade.natureza) +
          linhaDado("CAE", entidade.cae) +
          linhaDado("Sede", entidade.sede) +
          linhaDado("Província", entidade.provincia) +
          linhaDado("Correio institucional", entidade.email) +
          linhaDado("Telefone institucional", entidade.telefone) +
          linhaDado("Estado da entidade", entidade.estadoEntidade) +
          linhaDado("Constituição", entidade.constituicao, true) +
          linhaDado("Capital", entidade.capital, true) +
        "</dl>" +
        "<p>" + esc(entidade.objecto) + "</p>" +
        "<p class=\"aviso-vista\">" + esc(entidade.confirmacaoTexto) + "</p>" +
      "</section>" +
      "<section class=\"painel\">" +
        "<h2>Cadeia na Central</h2>" +
        renderCadeia(entidade.cadeia) +
        "<h2>O que o registo comercial já mostra</h2>" +
        "<ul class=\"lista-modulos\">" +
          entidade.socios.map(function (socio) {
            return "<li><strong>" + esc(socio.nome) + "</strong><br>" + esc(socio.detalhe) + "</li>";
          }).join("") +
        "</ul>" +
        "<p>" + esc(entidade.espelhoNota) + "</p>" +
      "</section>" +
    "</div>" +
    notaSede +
    "<h2>Beneficiários efectivos</h2>" +
    pessoas +
    declarante +
    "<h2>Notas do processo</h2>" +
    "<p>" + esc(entidade.gueSabe) + "</p>" +
    "<p>" + esc(entidade.crbeAcrescenta) + "</p>" +
    (entidade.historico.length
      ? "<h2>Histórico</h2><ul class=\"lista-modulos\">" +
        entidade.historico.map(function (facto) {
          return "<li><strong>" + esc(facto.data) + ".</strong> " + esc(facto.facto) + "</li>";
        }).join("") + "</ul>"
      : "");

  const botao = document.getElementById("vista");
  const nota = document.getElementById("vista-nota");
  botao.addEventListener("click", function () {
    const activa = document.body.dataset.vista !== "autoridade";
    document.body.dataset.vista = activa ? "autoridade" : "publica";
    botao.setAttribute("aria-pressed", activa ? "true" : "false");
    botao.textContent = activa ? "Voltar à vista pública" : "Ver camada da autoridade";
    nota.textContent = activa
      ? "Camada da autoridade, artigos 30.º e 31.º."
      : "Vista pública, artigo 29.º";
  });
}

function initVigilancia() {
  const mesa = document.getElementById("mesa");
  if (!mesa) return;
  const ordem = { bloqueio: 0, atencao: 1, ok: 2 };
  const ordenadas = ENTIDADES.slice().sort(function (a, b) {
    return (ordem[a.tom] - ordem[b.tom]) || a.firma.localeCompare(b.firma, "pt");
  });

  function desenhar(filtro) {
    const visiveis = ordenadas.filter(function (entidade) {
      return filtro === "todas" || entidade.sinais.indexOf(filtro) !== -1;
    });
    mesa.innerHTML = visiveis.length
      ? visiveis.map(function (entidade) {
        return (
          "<article class=\"caso-mesa\">" +
            "<div>" +
              "<p class=\"estado " + esc(entidade.tom) + "\">" + esc(entidade.estadoRegisto) + "</p>" +
              "<h2>" + esc(entidade.firma) + "</h2>" +
              "<p class=\"meta\">" + esc(entidade.nif) + " · " + esc(entidade.canal) + "</p>" +
              "<p><a href=\"ficha.html?id=" + esc(entidade.id) + "\">Abrir a ficha</a></p>" +
            "</div>" +
            "<div><p class=\"rotulo\">Registo</p><p>" + esc(entidade.gueSabe) + "</p></div>" +
            "<div><p class=\"rotulo\">Situação</p><p>" + esc(entidade.crbeAcrescenta) + "</p></div>" +
          "</article>"
        );
      }).join("")
      : "<p class=\"vazio\">Nenhum caso neste filtro.</p>";
  }

  document.getElementById("filtros").addEventListener("click", function (evento) {
    const botao = evento.target.closest("button");
    if (!botao) return;
    document.querySelectorAll("#filtros button").forEach(function (outro) {
      outro.setAttribute("aria-pressed", outro === botao ? "true" : "false");
    });
    desenhar(botao.dataset.filtro);
  });
  desenhar("todas");
}

function numeroCampo(id) {
  const valor = Number(document.getElementById(id).value);
  return Number.isFinite(valor) ? valor : 0;
}

function formatarPercentagem(valor) {
  return new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 1 }).format(valor) + "%";
}

function initDeclarar() {
  const form = document.getElementById("declaracao");
  if (!form) return;
  const paineis = Array.prototype.slice.call(document.querySelectorAll(".passo"));
  const botoes = Array.prototype.slice.call(document.querySelectorAll(".passos button"));
  let indice = 0;

  function mostrar(novo) {
    indice = Math.max(0, Math.min(paineis.length - 1, novo));
    paineis.forEach(function (painel, posicao) {
      painel.classList.toggle("activo", posicao === indice);
    });
    botoes.forEach(function (botao, posicao) {
      botao.setAttribute("aria-selected", posicao === indice ? "true" : "false");
    });
    document.getElementById("anterior").hidden = indice === 0;
    document.getElementById("seguinte").hidden = indice === paineis.length - 1;
    actualizarCadeia();
  }

  function actualizarCadeia() {
    const intermedia = numeroCampo("pct-intermedia");
    const rosa = numeroCampo("pct-rosa");
    const mateus = numeroCampo("pct-mateus");
    const soma = intermedia + rosa;
    const indirecta = (intermedia * mateus) / 100;
    const somaEl = document.getElementById("soma");
    const cadeia = document.getElementById("cadeia-demo");
    const leitura = document.getElementById("leitura-mateus");
    const fecha = Math.abs(soma - 100) < 0.05;
    somaEl.textContent = "Participação directa somada: " + formatarPercentagem(soma) +
      (fecha ? ". A estrutura directa fecha em 100%." : ". A declaração não segue enquanto a soma não fechar em 100%.");
    somaEl.className = fecha ? "soma" : "soma erro";
    leitura.textContent = "Participação económica do Mateus Silva: " + formatarPercentagem(indirecta) + ".";
    cadeia.innerHTML = renderCadeia([{
      tipo: "entidade",
      papel: "Entidade em constituição",
      nome: "Estaleiro da Corimba, Lda.",
      detalhe: "Objecto do registo",
      filhos: [
        {
          tipo: "pessoa",
          papel: rosa >= 25 ? "Beneficiária efectiva" : "Participação directa",
          nome: "Rosa Cambuta",
          detalhe: formatarPercentagem(rosa) + " directo",
          filhos: []
        },
        {
          tipo: "intermedia",
          papel: "Sociedade intermédia",
          nome: "Corimba Participações, Lda.",
          detalhe: formatarPercentagem(intermedia) + " do Estaleiro",
          filhos: [
            {
              tipo: "pessoa",
              papel: indirecta >= 25 ? "Beneficiário efectivo" : "Abaixo do limiar presuntivo",
              nome: "Mateus Silva",
              detalhe: formatarPercentagem(mateus) + " da intermédia · " + formatarPercentagem(indirecta) + " económico",
              filhos: []
            }
          ]
        }
      ]
    }]);
    return fecha;
  }

  botoes.forEach(function (botao, posicao) {
    botao.addEventListener("click", function () { mostrar(posicao); });
  });
  document.getElementById("seguinte").addEventListener("click", function () { mostrar(indice + 1); });
  document.getElementById("anterior").addEventListener("click", function () { mostrar(indice - 1); });
  form.addEventListener("input", actualizarCadeia);
  document.getElementById("associar-doc").addEventListener("click", function () {
    document.getElementById("estado-doc").textContent = "Associado";
  });

  document.getElementById("introduzir-erro").addEventListener("click", function () {
    document.getElementById("pct-intermedia").value = "75";
    mostrar(2);
  });
  document.getElementById("repor").addEventListener("click", function () {
    document.getElementById("pct-intermedia").value = "60";
    document.getElementById("pct-rosa").value = "40";
    document.getElementById("pct-mateus").value = "70";
    actualizarCadeia();
  });

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const erro = document.getElementById("erro-submissao");
    if (!document.getElementById("confirma").checked) {
      erro.hidden = false;
      erro.textContent = "Confirme a declaração antes de submeter.";
      return;
    }
    if (!actualizarCadeia()) {
      erro.hidden = false;
      erro.textContent = "A soma das participações directas não é 100%. Corrija as percentagens.";
      mostrar(2);
      return;
    }
    erro.hidden = true;
    document.querySelector(".declaracao-grelha").hidden = true;
    document.getElementById("intro-declaracao").hidden = true;
    const recibo = document.getElementById("recibo");
    recibo.hidden = false;
    document.getElementById("recibo-indirecta").textContent = formatarPercentagem(
      (numeroCampo("pct-intermedia") * numeroCampo("pct-mateus")) / 100
    );
    recibo.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("nova").addEventListener("click", function () {
    document.getElementById("recibo").hidden = true;
    document.querySelector(".declaracao-grelha").hidden = false;
    document.getElementById("intro-declaracao").hidden = false;
    mostrar(0);
  });

  mostrar(0);
}

document.addEventListener("DOMContentLoaded", function () {
  const pagina = document.body.dataset.page;
  if (pagina === "consulta") initConsulta();
  if (pagina === "ficha") initFicha();
  if (pagina === "vigilancia") initVigilancia();
  if (pagina === "declarar") initDeclarar();
});
