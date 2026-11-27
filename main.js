(function () {
  "use strict";

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Modo dia e modo noite */
  var raiz = document.documentElement;
  var botaoTema = document.getElementById("botao-tema");

  function temaAtual() {
    if (raiz.dataset.theme) {
      return raiz.dataset.theme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function aplicarRotulo() {
    if (!botaoTema) { return; }
    var escuro = temaAtual() === "dark";
    botaoTema.textContent = escuro ? "Modo dia" : "Modo noite";
    botaoTema.setAttribute("aria-pressed", String(escuro));
  }

  try {
    var salvo = localStorage.getItem("tema");
    if (salvo === "dark" || salvo === "light") {
      raiz.dataset.theme = salvo;
    }
  } catch (erro) {
   
  }

  aplicarRotulo();

  if (botaoTema) {
    botaoTema.addEventListener("click", function () {
      var novo = temaAtual() === "dark" ? "light" : "dark";
      raiz.dataset.theme = novo;
      try {
        localStorage.setItem("tema", novo);
      } catch (erro) {
        /* ignora */
      }
      aplicarRotulo();
    });
  }

  /* 2. Mensagem digitada na faixa superior */
  var faixa = document.getElementById("mensagem-topo");

  if (faixa) {
    var frases = [
      "Psss...",
      "Bem vindo ao meu site!",
    ];

    if (reduzMovimento) {
      faixa.textContent = frases[1];
    } else {
      var indice = 0;
      var letras = 0;
      var apagando = false;

      var digitar = function () {
        var frase = frases[indice];
        letras += apagando ? -1 : 1;
        faixa.textContent = frase.slice(0, letras) + "|";

        var espera = apagando ? 35 : 80;

        if (!apagando && letras === frase.length) {
          apagando = true;
          espera = 1800;
        } else if (apagando && letras === 0) {
          apagando = false;
          indice = (indice + 1) % frases.length;
          espera = 400;
        }

        setTimeout(digitar, espera);
      };

      digitar();
    }
  }

  /* 3. Filtro de projetos */
  var filtros = document.querySelectorAll(".filters button");
  var projetos = document.querySelectorAll("[data-categoria]");
  var contador = document.getElementById("contador");

  function filtrar(categoria) {
    var visiveis = 0;
    projetos.forEach(function (item) {
      var mostrar = categoria === "todos" || item.dataset.categoria === categoria;
      item.hidden = !mostrar;
      if (mostrar) { visiveis += 1; }
    });
    if (contador) {
      contador.textContent = visiveis === 1 ? "1 projeto exibido" : visiveis + " projetos exibidos";
    }
  }

  filtros.forEach(function (botao) {
    botao.addEventListener("click", function () {
      filtros.forEach(function (outro) {
        outro.setAttribute("aria-pressed", String(outro === botao));
      });
      filtrar(botao.dataset.filtro);
    });
  });

  if (filtros.length > 0) {
    filtrar("todos");
  }

  /* 4. Validacao do formulario de contato */
  var formulario = document.getElementById("form-contato");

  if (formulario) {
    var status = document.getElementById("status");

    var mensagemDeErro = function (campo) {
      var valor = campo.value.trim();
      if (valor === "") {
        return "Preencha este campo.";
      }
      if (campo.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        return "Digite um e-mail válido, como nome@exemplo.com.";
      }
      if (campo.name === "mensagem" && valor.length < 10) {
        return "Escreva pelo menos 10 caracteres.";
      }
      return "";
    };

    var validarCampo = function (campo) {
      var erro = mensagemDeErro(campo);
      var alvo = document.getElementById(campo.id + "-erro");
      campo.setAttribute("aria-invalid", erro ? "true" : "false");
      alvo.textContent = erro;
      return erro === "";
    };

    var campos = formulario.querySelectorAll("input, textarea");

    campos.forEach(function (campo) {
      campo.addEventListener("blur", function () { validarCampo(campo); });
    });

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var tudoCerto = true;
      var primeiroInvalido = null;

      campos.forEach(function (campo) {
        if (!validarCampo(campo)) {
          tudoCerto = false;
          if (!primeiroInvalido) { primeiroInvalido = campo; }
        }
      });

      if (!tudoCerto) {
        status.textContent = "Corrija os campos indicados e envie de novo.";
        primeiroInvalido.focus();
        return;
      }

      var nome = formulario.elements.nome.value.trim();
      status.textContent = "Obrigada, " + nome + "! Sua mensagem foi registrada (simulação).";
      formulario.reset();
      campos.forEach(function (campo) { campo.setAttribute("aria-invalid", "false"); });
    });
  }
})();
document.querySelectorAll(".brilho").forEach(function (nome) {
  setInterval(function () {
    var estrela = document.createElement("span");
    var tamanho = 8 + Math.random() * 14;
    estrela.className = "estrela";
    estrela.style.left = Math.random() * 100 + "%";
    estrela.style.top = Math.random() * 100 + "%";
    estrela.style.width = tamanho + "px";
    estrela.style.height = tamanho + "px";
    nome.appendChild(estrela);
    setTimeout(function () { estrela.remove(); }, 1200);
  }, 250);
});
