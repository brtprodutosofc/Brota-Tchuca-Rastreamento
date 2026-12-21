// =========================================================================
// 🎨 LISTA DE ÍCONES (MATERIAL SYMBOLS OUTLINED) PARA CADA ETAPA
// =========================================================================
// • Pedido Confirmado:        "check_circle"            (check no círculo)
//   Alternativas:             "task_alt" | "receipt_long"
//
// • Em produção:              "precision_manufacturing" (engrenagem/produção)
//   Alternativas:             "inventory_2" | "build"
//
// • Enviado / Em trânsito:    "local_shipping"          (caminhão)
//   Alternativas:             "flight_takeoff" | "move_to_inbox"
//
// • Saiu para entrega (Rota): "two_wheeler"             (moto de entrega)
//   Alternativas:             "delivery_dining" | "directions_car" | "local_shipping"
//
// • Pedido Entregue:          "verified"                (selo confirmado)
//   Alternativas:             "package_2" | "home" | "done_all"

// =========================================================================
// 📦 PEDIDOS CADASTRADOS (ÁREA DE EDIÇÃO MANUAL)
// =========================================================================
// • Para atualizar um pedido: mude o estado das etapas ("concluido", "atual",
//   "pendente") e ajuste tag, icone, tituloStatus, horario e descricao.
// • Quando um pedido for entregue: apague o bloco inteiro dele.
// • Quando quiser adicionar outro pedido: copie um bloco e cole abaixo,
//   separando por vírgula.

const PEDIDOS_CADASTRADOS = {
  // --- PEDIDO 1: ADESIVOS —— ENTREGUES 👊 ---
  "BRT729": {
    tag: "Entregue",
    icone: "verified", // Troque por "local_shipping", "delivery_dining", "verified" etc.
    tituloStatus: "Entregue",
    horario: "20/12/2026 • 22:40",
    descricao: "Seu pedido foi entregue com sucesso! A equipe Brota Tchuca agradece pela confiança e preferência. Esperamos que aproveite sua compra!",
    endereco: {
      nome: "Igor Hawerroth",
      rua: "Vargem do Cedro, Nº 00",
      cidadeEstado: "São Martinho - SC",
      cep: "88765-000"
    },
    previsaoEntrega: "18 de dezembro de 2026",
    percurso: [
      {
        estado: "concluido",
        titulo: "Pedido Confirmado",
        horario: "05/12/2026 • 17:20",
        info: "Pagamento aprovado e pedido registrado."
      },
      {
        estado: "concluido",
        titulo: "Em produção",
        horario: "08/12/2026 • 17:01",
        info: "Seus adesivos foram enviados para produção e preparação."
      },
      {
        estado: "concluido",
        titulo: "Enviado / Em trânsito",
        horario: "10/12/2026 • 18:05",
        info: "Objeto postado e em deslocamento para a cidade de destino."
      },
      {
        estado: "concluido",
        titulo: "Saiu para entrega",
        horario: "17/12/2026 • 11:52",
        info: "O entregador sairá com o seu pacote em breve."
      },
      {
        estado: "concluido",
        titulo: "Pedido Entregue",
        horario: "20/12/2026 • 22:40",
        info: "Entrega concluída ao destinatário."
      }
    ]
  },

  // --- PEDIDO 2: CAMISA ---
  "BRT0000194": {
    tag: "Enviado",
    icone: "local_shipping", // Troque conforme a lista no topo
    tituloStatus: "Enviado",
    horario: "18/12/2026 • 13:12",
    descricao: "Seu pedido das camisetas já foi despachado pela equipe Brota Tchuca e está a caminho do endereço informado.",
    endereco: {
      nome: "Igor Hawerroth",
      rua: "Vargem do Cedro, Nº 00",
      cidadeEstado: "São Martinho - SC",
      cep: "88765-000"
    },
    previsaoEntrega: "03 de janeiro de 2027",
    percurso: [
      {
        estado: "concluido",
        titulo: "Pedido Confirmado",
        horario: "05/12/2026 • 17:20",
        info: "Pagamento aprovado e pedido registrado."
      },
      {
        estado: "concluido",
        titulo: "Em produção",
        horario: "09/12/2026 • 12:06",
        info: "Camisa em fase de produção e acabamento."
      },
      {
        estado: "atual",
        titulo: "Enviado / Em trânsito",
        horario: "18/12/2026 • 13:12",
        info: "Aguardando postagem para transporte."
      },
      {
        estado: "pendente",
        titulo: "Saiu para entrega",
        horario: "Aguardando",
        info: "O entregador sairá com o seu pacote em breve."
      },
      {
        estado: "pendente",
        titulo: "Pedido Entregue",
        horario: "Aguardando",
        info: "Entrega concluída ao destinatário."
      }
    ]
  }
};

// =========================================================================
// 🔍 LÓGICA DO RASTREAMENTO
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const formRastreio = document.getElementById("form-rastreio");
  const inputCodigo = document.getElementById("input-codigo");
  const btnLimpar = document.getElementById("btn-limpar");
  const boxErro = document.getElementById("box-erro");
  const boxResultado = document.getElementById("box-resultado");

  const resCodigo = document.getElementById("res-codigo");
  const resTag = document.getElementById("res-tag");
  const resIcone = document.querySelector(".icone-status-principal .material-symbols-outlined");
  const resTituloStatus = document.getElementById("res-titulo-status");
  const resHorario = document.getElementById("res-horario");
  const resDescricao = document.getElementById("res-descricao");
  const listaPercurso = document.getElementById("lista-percurso");

  const resDestinatario = document.getElementById("res-destinatario");
  const resRua = document.getElementById("res-rua");
  const resCidadeEstado = document.getElementById("res-cidade-estado");
  const resCep = document.getElementById("res-cep");
  const resPrevisao = document.getElementById("res-previsao");

  // Mostra ou esconde o botão X de limpar conforme o usuário digita
  inputCodigo.addEventListener("input", () => {
    if (inputCodigo.value.trim().length > 0) {
      btnLimpar.classList.remove("oculto");
    } else {
      btnLimpar.classList.add("oculto");
      boxErro.classList.add("oculto");
      boxResultado.classList.add("oculto");
    }
  });

  // Limpa o campo ao clicar no X
  btnLimpar.addEventListener("click", () => {
    inputCodigo.value = "";
    btnLimpar.classList.add("oculto");
    boxErro.classList.add("oculto");
    boxResultado.classList.add("oculto");
    inputCodigo.focus();
  });

  // Ao enviar o formulário de busca
  formRastreio.addEventListener("submit", (e) => {
    e.preventDefault();

    const codigoDigitado = inputCodigo.value.trim();

    if (!codigoDigitado) {
      inputCodigo.focus();
      return;
    }

    boxErro.classList.add("oculto");
    boxResultado.classList.add("oculto");

    const pedido = Object.prototype.hasOwnProperty.call(PEDIDOS_CADASTRADOS, codigoDigitado)
      ? PEDIDOS_CADASTRADOS[codigoDigitado]
      : null;

    requestAnimationFrame(() => {
      if (!pedido) {
        boxErro.classList.remove("oculto");
        return;
      }

      resCodigo.textContent = codigoDigitado;
      resTag.textContent = pedido.tag;
      resIcone.textContent = pedido.icone || "local_shipping";
      resTituloStatus.textContent = pedido.tituloStatus;
      resHorario.textContent = pedido.horario;
      resDescricao.textContent = pedido.descricao;

      // Preenche o endereço de entrega
      const end = pedido.endereco || {};
      resDestinatario.textContent = end.nome || "";
      resRua.textContent = end.rua || "";
      resCidadeEstado.textContent = end.cidadeEstado || "";
      resCep.textContent = end.cep ? `CEP: ${end.cep}` : "";

      // Preenche a previsão de entrega
      resPrevisao.textContent = pedido.previsaoEntrega || "A definir";

      // Preenche o percurso
      listaPercurso.innerHTML = "";
      pedido.percurso.forEach((etapa) => {
        const li = document.createElement("li");
        li.className = `timeline-item ${etapa.estado}`;

        const conteudoPonto =
          etapa.estado === "concluido" ? `<i class="bi bi-check"></i>` : "";

        li.innerHTML = `
          <span class="timeline-ponto">${conteudoPonto}</span>
          <div class="timeline-titulo">${etapa.titulo}</div>
          ${etapa.horario ? `<div class="timeline-hora">${etapa.horario}</div>` : ""}
          ${etapa.info ? `<div class="timeline-info">${etapa.info}</div>` : ""}
        `;

        listaPercurso.appendChild(li);
      });

      boxResultado.classList.remove("oculto");
    });
  });

  // =========================================================================
  // 🌍 CONFIGURAÇÕES GLOBAIS DE PROTEÇÃO
  // =========================================================================

  document.addEventListener("contextmenu", (e) => {
    if (e.target !== inputCodigo) {
      e.preventDefault();
    }
  });

  document.addEventListener("dragstart", (e) => {
    e.preventDefault();
  });

  ["copy", "cut", "paste"].forEach((evento) => {
    document.addEventListener(evento, (e) => {
      if (e.target !== inputCodigo) {
        e.preventDefault();
      }
    });
  });

  document.addEventListener("touchstart", (e) => {
    if (e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  let ultimoToque = 0;
  document.addEventListener("touchend", (e) => {
    const agora = Date.now();
    if (agora - ultimoToque <= 300) {
      e.preventDefault();
    }
    ultimoToque = agora;
  }, { passive: false });

  document.addEventListener("keydown", (e) => {
    const tecla = e.key.toLowerCase();
    const ctrlOuCmd = e.ctrlKey || e.metaKey;

    if (document.activeElement === inputCodigo && ctrlOuCmd && ["v", "c", "x", "a"].includes(tecla)) {
      return;
    }

    if (
      e.key === "F12" ||
      (ctrlOuCmd && e.shiftKey && ["i", "j", "c"].includes(tecla)) ||
      (ctrlOuCmd && ["u", "s", "c", "x", "a", "p", "+", "-", "=", "0"].includes(tecla))
    ) {
      e.preventDefault();
    }
  });

  window.addEventListener("error", (e) => {
    e.preventDefault();
  });

  window.addEventListener("unhandledrejection", (e) => {
    e.preventDefault();
  });
});
