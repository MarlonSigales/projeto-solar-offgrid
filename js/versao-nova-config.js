/* © 2026 Marlon Soares Sigales, Ádamo de Sousa Araújo e Ricardo Scherer Pohndorf (ver LICENSE). O que a versão atualizada recolhe neste aplicativo. */
(() => {
  "use strict";
  // todas as etapas de aula continuam no caminho; nenhum campo, tabela ou resultado é recolhido: só saem textos de introdução
  VersaoNova.iniciar({
    id: "offgrid", padrao: true, chave: ".top .actions", raiz: "#sheet", depoisDe: ".sheet-head", tela: () => cur + 1, redesenhar: () => render(), cartao: ".block,.card,details:not(.guia)",
    fixo: ["#sobre", ".top .eyebrow"], comum: ["p.intro"],
    telas: {
      1: { frase: "<b>De quem é a obra e quem assina?</b>" },
      2: { frase: "<b>Onde fica?</b> A irradiação do pior mês define o tamanho do sistema." },
      3: { frase: "<b>O que vai ser ligado, e por quantas horas por dia?</b>" },
      4: { frase: "<b>Quantos dias sem sol o sistema aguenta, e com que equipamentos?</b>" },
      6: { frase: "<b>Resultado do banco de baterias.</b> Só confira." },
      8: { frase: "<b>Resultado dos painéis e do controlador.</b> Só confira." },
      9: { frase: "<b>Haverá gerador ou outra fonte?</b>" },
      10: { frase: "<b>Cabos, proteções e barramentos.</b> Informe os comprimentos; o resto é calculado." },
      12: { frase: "<b>Quanto custa?</b> Confira os preços e a mão de obra." },
      13: { frase: "<b>Pronto: gere o relatório em PDF.</b>" }
    }
  });
})();
