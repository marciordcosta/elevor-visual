// ==UserScript==
// @name         Elevor Mobile - Novo Pedido e Cadastro de Clientes
// @namespace    elevor-mobile
// @version      0.3.0
// @description  Visual de app para a tela Novo Pedido do ERP360 no celular (só CSS, não mexe no que o sistema faz)
// @match        *://*.elevor.cloud/*/ERP360/CD_Pedidos.aspx*
// @match        *://*/*ERP360/CD_Pedidos.aspx*
// @match        *://*.elevor.cloud/*/ERP360/CD_Clientes.aspx*
// @match        *://*/*ERP360/CD_Clientes.aspx*
// @match        *://*.elevor.cloud/*/ERP360/CL_Pedidos.aspx*
// @match        *://*/*ERP360/CL_Pedidos.aspx*
// @run-at       document-start
// @grant        GM_addStyle
// @grant        unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  // Só aplica em tela de celular (até 820px). No computador a tela fica como sempre foi.
  const CSS = `
@media (max-width: 820px) {

  /* ================= APP: fundo, cores ================= */
  body, main, .animsition { background: #eef1f5 !important; }
  .tableERP {
    --verde: #1f7a3d; --texto: #1d2a33; --suave: #6b7885; --campo: #f1f4f8;
    --sombra: 0 1px 2px rgba(20,40,60,.06), 0 4px 14px rgba(20,40,60,.06);
    color: var(--texto);
  }
  .container-fluid { padding-left: 12px !important; padding-right: 12px !important; }
  main { padding-bottom: 40px !important; }
  .page-title-sm { font-size: 24px !important; font-weight: 800; padding: 10px 14px 4px; }
  .scroll-container, #ContentPlaceHolder1_footerMasterPage { display: none !important; }
  /* Sem rolagem para os lados: "clip" não deixa nem o navegador deslocar a página (o "hidden" deixava) */
  html, body { overflow-x: clip !important; max-width: 100vw !important; }
  header.header, main.main { max-width: 100vw !important; box-sizing: border-box; }
  header.header { overflow: hidden; }

  /* ================= CAMPOS ================= */
  .tableERP input[type="text"], .tableERP input[type="datetime"], .tableERP input.form-control, .tableERP select, .tableERP textarea, .tableERP .CaixaTexto {
    width: 100% !important; max-width: 100% !important; box-sizing: border-box !important;
    min-height: 50px; font-size: 18px !important; padding: 8px 14px !important;
    background: var(--campo) !important; border: 2px solid transparent !important; border-radius: 12px !important;
    color: var(--texto); box-shadow: none !important; outline: 0;
  }
  .tableERP select, .tableERP input[type="text"], .tableERP input.form-control { font-weight: 600; }
  .tableERP input:focus, .tableERP select:focus, .tableERP textarea:focus { background: #fff !important; border-color: var(--verde) !important; }
  .tableERP textarea { min-height: 96px; height: auto !important; }
  .tableERP .RadComboBox {
    max-width: 100% !important; min-width: 0 !important; background: var(--campo) !important;
    border: 2px solid transparent !important; border-radius: 12px !important; box-sizing: border-box;
  }
  .tableERP .RadComboBox table, .tableERP .RadComboBox td { background: transparent !important; border: 0 !important; }
  .tableERP .RadComboBox input.rcbInput { background: transparent !important; border: 0 !important; font-size: 18px !important; min-height: 46px; padding-left: 12px !important; }

  /* ================= LAYOUT: tabela principal em coluna ================= */
  .tableERP { display: flex; flex-direction: column; width: 100%; }
  .tableERP > tbody { display: flex; flex-flow: row wrap; width: 100%; gap: 10px 0; }   /* cada bloco ocupa a linha toda, exceto Empresa e Número, lado a lado */
  .tableERP > tbody > tr { display: contents; }
  .tableERP > tbody > tr > td { display: block; width: 100%; box-sizing: border-box; padding: 0; order: 0; }
  .tableERP > tbody > tr:first-child > td { order: -10; }
  .tableERP > tbody > tr:nth-child(n+9) > td { order: 2; }
  .tableERP, .tableERP > tbody, .tableERP > tbody > tr, .tableERP > tbody > tr > td { min-width: 0 !important; max-width: 100%; }
  .tableERP td, .tableERP th { white-space: normal !important; }
  td[rowspan="6"][align] { display: none !important; }

  /* Cartões do topo: Cliente, Natureza, Vendedor (o bloco Empresa/Número/Data/Status é montado mais abaixo) */
  .tableERP > tbody > tr:is(:nth-child(5), :nth-child(7), :nth-child(8)) {
    display: block; box-sizing: border-box; width: 100%;
    background: #fff; border-radius: 16px; padding: 12px 14px 14px; box-shadow: var(--sombra);
  }
  .tableERP > tbody > tr:nth-child(5) { order: -2; }   /* Cliente */
  .tableERP > tbody > tr:nth-child(7) { order: -1; }   /* Natureza */
  .tableERP > tbody > tr:nth-child(8) { order: 0; }    /* Vendedor */
  .tableERP > tbody > tr:is(:nth-child(5), :nth-child(7), :nth-child(8)) > td { order: 0 !important; }
  .tableERP > tbody > tr > td:first-child:not([colspan]),
  td[rowspan="6"] table[align="left"] > tbody > tr > td:first-child {
    font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; padding: 0 2px 5px;
  }

  /* Cartões brancos de Cliente, Natureza e Vendedor (escolhidos pelo campo que contêm, não pela posição) */
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]),
  .tableERP > tbody > tr:has([id$="_drlCodNaturezaOperacao"]),
  .tableERP > tbody > tr:has([id$="_drlCodFuncionarios"]) {
    display: block !important; box-sizing: border-box; width: 100%;
    background: #fff !important; border-radius: 16px !important; padding: 12px 14px 14px !important; box-shadow: var(--sombra);
  }
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) { order: -2; }
  .tableERP > tbody > tr:has([id$="_drlCodNaturezaOperacao"]) { order: -1; }
  .tableERP > tbody > tr:has([id$="_drlCodFuncionarios"]) { order: 0; }

  /* ================= Bloco 1, num cartão só: Empresa, Número do pedido, Data e Status ================= */
  .tableERP > tbody > tr:is(:nth-child(2), :nth-child(3), :nth-child(4)) > td {
    background: #fff; margin-top: -10px; box-sizing: border-box;
  }
  .tableERP > tbody > tr:nth-child(2) > td:nth-child(1) { order: -9; margin-top: 0; width: 100%; border-radius: 16px 16px 0 0; padding: 12px 14px 5px; }   /* Empresa (rótulo) */
  .tableERP > tbody > tr:nth-child(2) > td:nth-child(2) { order: -7; width: 100%; padding: 0 14px 10px; }                                                      /* Empresa */
  .tableERP > tbody > tr:nth-child(3) > td:nth-child(1) { order: -8; margin-top: 0; width: 38%; border-radius: 0 16px 0 0; padding: 12px 14px 5px 7px; font-size: 0 !important; }                           /* Número (rótulo) */
  .tableERP > tbody > tr:nth-child(3) > td:nth-child(1)::before { content: "Nº do pedido"; font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--suave); }
  .tableERP > tbody > tr:nth-child(3) > td:nth-child(2) { order: -6; width: 38%; padding: 0 14px 10px 7px; font-size: 0; }                                         /* Número */
  .tableERP > tbody > tr:nth-child(3) > td { display: none !important; }   /* Nº do pedido: escondido (aparece na consulta) */
  /* Empresa: letra menor para o nome caber numa linha só, mesmo em celular estreito */
  .tableERP > tbody > tr:nth-child(2) > td:nth-child(2) select { font-size: 15px !important; padding: 8px 8px 8px 12px !important; white-space: nowrap; text-overflow: ellipsis; overflow: hidden; }
  .tableERP > tbody > tr:nth-child(3) > td:nth-child(2) > span { display: none; }                                                                 /* Número Origem some */
  .tableERP > tbody > tr:nth-child(3) input[id$="_txtNumero"] { font-weight: 800; color: var(--texto) !important; opacity: 1; }
  .tableERP > tbody > tr:nth-child(4) > td:nth-child(1) { order: -5; padding: 4px 14px 5px; }                                                     /* Data (rótulo) */
  .tableERP > tbody > tr:nth-child(4) > td:nth-child(2) { order: -4; padding: 0 14px 14px; border-radius: 0 0 16px 16px; box-shadow: var(--sombra); }                                                    /* Data */
  /* Status (esquerda) e Data (direita) lado a lado: os blocos internos do Status viram itens do cartão */
  .tableERP > tbody > tr:nth-child(2) > td[rowspan="6"]:not([align]), .tableERP > tbody > tr:nth-child(2) > td[rowspan="6"]:not([align]) table, .tableERP > tbody > tr:nth-child(2) > td[rowspan="6"]:not([align]) tbody, .tableERP > tbody > tr:nth-child(2) > td[rowspan="6"]:not([align]) tr:has([id$="_drlStatus"]) { display: contents !important; }
  .tableERP > tbody > tr:nth-child(2) > td[rowspan="6"]:not([align]) tr:has([id$="_drlStatus"]) > td:first-child { order: -5; width: 50% !important; margin-top: -10px; background: #fff; padding: 4px 7px 5px 14px !important; box-sizing: border-box; }
  .tableERP > tbody > tr:nth-child(2) > td[rowspan="6"]:not([align]) tr:has([id$="_drlStatus"]) > td:last-child { order: -4; width: 50% !important; margin-top: -10px; background: #fff; padding: 0 7px 14px 14px !important; border-radius: 0 0 0 16px; box-shadow: var(--sombra); box-sizing: border-box; }
  .tableERP > tbody > tr:nth-child(4) > td:nth-child(1) { width: 50% !important; padding: 4px 14px 5px 7px !important; }
  .tableERP > tbody > tr:nth-child(4) > td:nth-child(2) { width: 50% !important; padding: 0 14px 14px 7px !important; border-radius: 0 0 16px 0 !important; }
  /* Calendário ao lado da data */
  .tableERP .input-group { display: flex; flex-wrap: nowrap; width: 100%; }
  .tableERP .input-group > input { flex: 1 1 auto; width: auto !important; border-radius: 12px 0 0 12px !important; }
  .tableERP .input-group > :not(input):not(.datepicker):not(.datepicker-dropdown):not([class*="picker"]), .tableERP .input-group-append > *, .tableERP .input-group-append {
    background: var(--campo) !important; border: 0 !important; border-radius: 0 12px 12px 0; min-height: 50px; padding: 0 16px; display: flex; align-items: center; justify-content: center; color: var(--texto);
  }

  /* ================= O que some (continua na página, só escondido) ================= */
  [id$="_trCentrosCusto"],
  .tableERP > tbody > tr:has([id$="_lnkMais"]),
  .tableERP > tbody > tr:has([id$="_chkEnviarEmail"]),
  .tableERP > tbody > tr:has([id$="_lnkInteracoes"]),
  .tableERP > tbody > tr:has([id$="_rgdInteracoesPreVenda"]),
  [id$="_rblTipoFormaPagamento"],
  .tableERP > tbody > tr:not(:has(*)),
  .tableERP > tbody > tr:has(> td:only-child:empty) { display: none !important; }

  /* ================= Empresa: só Empresa + Status (Tipo e Data Entrega escondidos) ================= */
  td[rowspan="6"] { margin-top: 12px; }
  td[rowspan="6"] table, td[rowspan="6"] tbody, td[rowspan="6"] tr, td[rowspan="6"] td { display: block; width: 100%; padding: 0; }
  td[rowspan="6"] table[align="left"] > tbody > tr:not(:has([id$="_drlStatus"])) { display: none !important; }
  td[rowspan="6"] table[align="left"] > tbody > tr:has([id$="_drlStatus"]) select { font-weight: 700; }

  /* Botões de opção viram "pílulas" */
  .tableERP table.radio, .tableERP table.radio tbody, .tableERP table.radio tr { display: block; width: auto; }
  .tableERP table.radio td { display: inline-block; width: auto; padding: 0 !important; margin: 0 6px 6px 0; }
  .tableERP .radio input[type="radio"] { display: none !important; }
  .tableERP .radio label::before, .tableERP .radio label::after { display: none !important; content: none !important; }
  .tableERP .radio label { display: inline-block; padding: 10px 20px; border-radius: 999px; background: var(--campo); font-size: 17px; font-weight: 600; margin: 0; }
  .tableERP .radio input:checked + label { background: var(--verde); color: #fff; }

  /* ================= Cliente: código + busca + lupa + ícones ================= */
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:nth-child(2) { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  /* Cliente: em cima, o código (texto pequeno, como o Estoque) e os ícones à direita; embaixo, a caixa de busca por nome.
     A caixa do código continua na página (o sistema usa), só fica invisível. */
  [id$="_drlCodClientes"] { order: 6; flex: 1 1 100%; }   /* caixa de busca por nome: por último, embaixo dos ícones */
  /* Cliente: a caixa do CÓDIGO é a de digitar, na mesma linha dos ícones; a busca rápida por nome some (nome/telefone/etc: só na lupa) */
  .tableERP input[id$="_txtCodClientes"][type="text"] {
    order: 1; flex: 1 1 0 !important; width: auto !important; min-width: 0 !important; height: 50px; min-height: 50px;
    position: static !important; opacity: 1 !important; pointer-events: auto !important; margin: 0 !important;
  }
  /* O nome do cliente aparece embaixo dos ícones, só para leitura (sem seta, não abre) */
  .tableERP [id$="_drlCodClientes"].RadComboBox { order: 6; flex: 1 1 100%; pointer-events: none; background: transparent !important; border-color: transparent !important; }
  .tableERP [id$="_drlCodClientes"] input.rcbInput { font-weight: 800 !important; padding-left: 2px !important; }
  .tableERP [id$="_drlCodClientes"].RadComboBox[id] { border: 0 !important; box-shadow: none !important; outline: 0 !important; min-height: 0 !important; height: auto !important; padding: 0 !important; }
  .tableERP [id$="_drlCodClientes"].RadComboBox[id] .rcbArrowCell { display: none !important; }
  .tableERP [id$="_drlCodClientes"].RadComboBox[id] table, .tableERP [id$="_drlCodClientes"].RadComboBox[id] td, .tableERP [id$="_drlCodClientes"].RadComboBox[id] .rcbInputCell { border: 0 !important; box-shadow: none !important; background: transparent !important; }
  .tableERP [id$="_drlCodClientes"].RadComboBox[id] input.rcbInput { border: 0 !important; box-shadow: none !important; min-height: 0 !important; height: auto !important; padding: 4px 2px !important; background: transparent !important; }
  .tableERP [id$="_drlCodClientes"].RadComboBox[id] input.rcbInput { font-size: 16px !important; font-weight: 800 !important; text-overflow: ellipsis; }
  .em-cod { display: none !important; }
  /* Cliente: sem a lupa (a busca é a caixa acima). Em cima: Consumidor e Novo cliente; embaixo: o nome com os detalhes do cadastro e a carinha ao lado */
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child { display: grid !important; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px 6px; align-items: center; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > .em-busca-cli { grid-column: 1 / -1; grid-row: 1; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > .em-busca-lista { grid-column: 1 / -1; grid-row: 2; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > a[id$="_lnkClientes"] { grid-column: 9 / 13; grid-row: 3; flex: none !important; width: auto !important; min-width: 0 !important; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > a.em-consumidor { grid-column: 1 / 5; grid-row: 3; flex: none !important; width: auto !important; min-width: 0 !important; padding: 0 4px !important; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > a.em-novo-cli { grid-column: 5 / 9; grid-row: 3; flex: none !important; width: auto !important; min-width: 0 !important; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > [id$="_drlCodClientes"].RadComboBox { grid-column: 1 / 11; grid-row: 4; min-width: 0 !important; width: auto !important; }
  html .tableERP [id$="_drlCodClientes"].RadComboBox[id] input.rcbInput { font-weight: 400 !important; font-size: 14px !important; }
  /* Detalhes do cadastro: ícone do sistema, sem fundo, e só aparece com cliente inserido (como a carinha) */
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > a[id$="_lnkPosicaoCliente"] { grid-column: 11; grid-row: 4; flex: none !important; width: auto !important; min-width: 0 !important; height: auto !important; min-height: 0 !important; padding: 0 !important; background: transparent !important; box-shadow: none !important; justify-self: center; }
  html:not([data-em-cli]) .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > a[id$="_lnkPosicaoCliente"] { display: none !important; }
  html .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > [id$="_lblSituacaoCliente"] { grid-column: 12; grid-row: 4; justify-self: center; }
  .em-busca-cli { order: 0; flex: 1 0 100%; display: flex; gap: 8px; }
  .em-busca-txt { flex: 1 1 0; min-width: 0; height: 50px; box-sizing: border-box; padding: 0 14px; font-size: 17px; border: 0; border-radius: 12px; background: var(--campo, #f1f4f8); color: var(--texto, #1d2a33); }
  .em-busca-lista { order: 0; flex: 1 0 100%; display: flex; flex-direction: column; gap: 6px; max-height: 46vh; overflow-y: auto; overscroll-behavior: contain; }
  .em-busca-lista:empty { display: none; }
  .em-busca-msg { padding: 10px 4px; color: var(--suave, #6b7885); font-size: 15px; }
  .em-busca-item { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; width: 100%; border: 0; border-radius: 14px; background: #f6f8fa; padding: 12px 14px; text-align: left; }
  .em-busca-item:active { background: #e3ede6; }
  .em-busca-nome { font-size: 16px; font-weight: 800; color: var(--texto, #1d2a33); }
  .em-busca-resto { font-size: 14px; color: var(--suave, #6b7885); }
  .em-busca-ok { flex: 0 0 auto; height: 50px; padding: 0 18px; border: 0; border-radius: 12px; background: var(--verde, #1f7a3d); color: #fff; font-size: 16px; font-weight: 700; }
  /* Ordem dos ícones: lupa, novo cliente, mais informações e a "carinha" */
  [id$="_lnkClientes"], [id$="_lnkPosicaoCliente"], [id$="_lblSituacaoCliente"] { flex: 0 0 auto; }
  [id$="_lnkClientes"] { order: 2; }
  [id$="_lnkPosicaoCliente"] { order: 4; }
  [id$="_lblSituacaoCliente"] { order: 5; }
  .tableERP a.btn[id$="_lnkClientes"], .tableERP a.btn[id$="_lnkPosicaoCliente"], .tableERP a.btn[id$="_lnkProdutos"] {
    width: 50px; min-height: 50px; padding: 0; justify-content: center; display: inline-flex; align-items: center;
    background: var(--campo) !important; border: 0 !important; border-radius: 12px;
  }
  /* Ícone de novo cliente (criado pelo script), entre o código e a lupa */
  a.em-novo-cli {
    order: 3; flex: 0 0 auto; width: 50px; min-height: 50px; padding: 0; display: inline-flex; align-items: center; justify-content: center;
    background: var(--campo) !important; border: 0 !important; border-radius: 12px; color: var(--verde) !important; text-decoration: none; font-size: 18px;
  }
  .tableERP > tbody > tr > td:has([id$="_drlCodNaturezaOperacao"]) .RadComboBox { width: 100% !important; }
  /* Tabela de preço travada (vem do cadastro do cliente): cinza claro, sem seta, não abre */
  select[id$="_drlCodProdutosPrecos"][data-em-lock] { pointer-events: none; background: #f7f8fa !important; color: #98a3af !important; }
  select[id$="_drlCodProdutosPrecos"][data-em-lock]::picker-icon { display: none; }
  /* Aviso quando falta a tabela, e campos de produto bloqueados */
  .em-aviso { background: #fff4e0; color: #8a5200; border-radius: 12px; padding: 12px 14px; margin: 0 0 12px; font-size: 15px; font-weight: 600; line-height: 1.35; }
  .em-aviso[hidden] { display: none; }
  #Table6[data-em-sem-tabela] #Table9 > tbody > tr:nth-child(2) > td:not(:nth-child(5)) { opacity: .45; pointer-events: none; }

  /* ================= PRODUTOS: um cartão só ================= */
  .tableERP > tbody > tr > td:has(> #Table6) { background: transparent; padding: 0; box-shadow: none; }
  /* Dois cartões: "Produtos" (adicionar) e, logo abaixo, os itens já adicionados */
  #Table6 > tbody > tr:not(:has(> td.table-responsive)) { background: #fff; box-shadow: var(--sombra); }
  #Table6 > tbody > tr:first-child { border-radius: 16px 16px 0 0; padding: 14px 14px 0; margin-bottom: 0 !important; clip-path: inset(-14px -14px 0 -14px); }
  #Table6 > tbody > tr:not(:first-child):not(:has(> td.table-responsive)) { border-radius: 0 0 16px 16px; padding: 0 14px 14px; clip-path: inset(0 -14px -14px -14px); }
  #Table6 > tbody > tr:has(> td.table-responsive) { margin-top: 12px; background: #fff; border-radius: 16px; box-shadow: var(--sombra); padding: 2px 14px 6px; }
  #Table6 > tbody > tr:has(> td.table-responsive):not(:has([id*="_lblValorTotal_"])) { display: none; }
  #Table6, #Table6 > tbody, #Table6 > tbody > tr, #Table6 > tbody > tr > td { display: block; width: 100%; padding: 0; }
  #Table6 > tbody > tr:first-child { margin-bottom: 10px; }
  #Table6 > tbody > tr:first-child font { display: none !important; }   /* título "Produtos" tirado do card */
  #Table6 > tbody > tr:first-child { margin-bottom: 0 !important; }
  #Table9 { display: block; width: 100%; }
  #Table9 > tbody { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px 12px; width: 100%; max-width: 100%; box-sizing: border-box; }
  #Table9 .RadComboBox { min-height: 50px; height: 50px; } #Table9 .RadComboBox table { height: 100% !important; } #Table9 .RadComboBox input.rcbInput { height: 100% !important; font-size: 18px !important; }
  #Table9 .RadComboBox, #Table9 select, #Table9 input[type="text"] { max-width: 100% !important; min-width: 0 !important; box-sizing: border-box; }
  #Table9 > tbody > tr:first-child { display: none; }
  #Table9 td:empty { display: none; }

  /* Campos, na ordem: Tabela, Produto, Código | Quantidade, Valor, Adicionar (Referência escondida) */
  #Table9 > tbody > tr:nth-child(2) { display: contents; }
  #Table9 > tbody > tr:nth-child(2) > td { padding: 0; min-width: 0; }
  #Table9 > tbody > tr:nth-child(2) > td::before { display: block; font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; margin: 0 2px 5px; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(1)::before { content: "Código"; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(3)::before { content: "Produto"; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(4)::before { content: "Quantidade"; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(5)::before { content: "Tabela de preço"; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(6)::before { content: "Valor unitário"; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(2) { display: none; }                                   /* Referência */
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(5) { grid-column: 1 / -1; order: -4; }                  /* Tabela */
  /* Produto: pesquisa sozinha numa linha; abaixo Código + lupa; abaixo Quantidade + Valor unitário */
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(3) { display: contents; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(3)::before { grid-column: 1; order: -3; margin: 0 2px -4px; align-self: end; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(3) .RadComboBox { grid-column: 1 / -1; order: -3; width: 100% !important; box-sizing: border-box; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(3) > a.btn { grid-column: 2; order: -2; align-self: end; justify-self: start; min-height: 50px; min-width: 56px; display: inline-flex; align-items: center; justify-content: center; border-radius: 12px; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(3) > div:not(.RadComboBox):not(.em-cod-prod) { position: absolute; width: 0; height: 0; margin: 0; padding: 0; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(1) { order: -2; grid-column: 1; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(4) { order: -1; grid-column: 1; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(6) { grid-column: 2; order: -1; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(7) { grid-column: 1 / -1; order: 3; }   /* Adicionar: depois do estoque */
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(7)::before { content: none; }
  /* Campos de adicionar produto: peso normal (negrito só nos itens já adicionados); lupa e código saem, o código vira um texto pequeno em cima da caixa */
  #Table9 :is(input[type="text"], select, .rcbInput, .rcbInputCell input) { font-weight: 400 !important; }
  #Table9 > tbody > tr:nth-child(2) > td:nth-child(1), #Table9 > tbody > tr:nth-child(2) > td:nth-child(3) > a.btn { display: none !important; }
  #Table9 .RadComboBox input.rcbInput, #Table9 select[id$="_drlCodProdutosPrecos"] { font-size: 15px !important; line-height: 1.2 !important; padding-left: 14px !important; padding-top: 0 !important; padding-bottom: 0 !important; }
  .em-cod-prod { grid-column: 2; order: -3; margin: 0 2px -4px; align-self: end; text-align: right; font-size: 12px; font-weight: 400; color: var(--suave); }
  .em-cod-prod:empty { display: none; }
  #Table9 input[id$="_btnAdicionarProduto"] {
    width: 100% !important; min-height: 54px; font-size: 19px; font-weight: 800; letter-spacing: .02em;
    background: var(--verde) !important; color: #fff !important; border: 0 !important; border-radius: 14px;
  }

  /* Estoque / Disponível / Unidade */
  #Table9 > tbody > tr:nth-child(n+3) { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; padding: 0 2px; margin: -4px 0; order: 1; font-size: 15px; color: var(--suave); }   /* Estoque e Disponível lado a lado */
  #Table9 > tbody > tr:nth-child(3) > td:nth-child(7) { display: none; }                                                   /* Unidade some */
  #Table9 > tbody > tr:nth-child(n+3) > td { padding: 0; width: auto; }
  #Table9 > tbody > tr:nth-child(n+3) > td:nth-child(2) { display: none; }
  #Table9 > tbody > tr:nth-child(n+3) a { font-size: inherit; font-weight: inherit; color: inherit; text-decoration: none; }

  /* ================= Itens do pedido: cartões leves ================= */
  #Table6 td.table-responsive { overflow: visible; margin-top: 0; }
  [id$="_dgdProdutos"], [id$="_dgdProdutos"] > tbody { display: block; width: 100% !important; border: 0 !important; }
  [id$="_dgdProdutos"] > tbody > tr.DataGridHeader, [id$="_dgdProdutos"] > tbody > tr.DataGridPager { display: none; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]), select, textarea)) {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 6px;
    background: transparent; border-radius: 0; margin: 0; padding: 12px 0; border-bottom: 1px solid #e9edf1;
  }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]), select, textarea)) > td {
    display: block; padding: 0; border: 0 !important; text-align: left !important; font-size: 16px; width: auto;
  }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]), select, textarea)) > td:is(:nth-child(1), :nth-child(2), :nth-child(5), :nth-child(7), :nth-child(8), :nth-child(11), :nth-child(12), :nth-child(13), :nth-child(14)) { display: none; }
  [id$="_dgdProdutos"] td:nth-child(3) { flex: 1 0 100%; font-weight: 800; font-size: 17px !important; line-height: 1.25; margin-bottom: 2px; }
  [id$="_dgdProdutos"] td:nth-child(6) { font-weight: 700; }
  [id$="_dgdProdutos"] td:nth-child(4) { color: var(--suave); }
  [id$="_dgdProdutos"] td:nth-child(9) { color: var(--suave); }
  [id$="_dgdProdutos"] td:nth-child(9)::before { content: "× R$ "; }
  [id$="_dgdProdutos"] td:nth-child(9)[data-em-dp]::after { content: " · " attr(data-em-dp); color: var(--verde); font-weight: 700; font-size: 14px; }
  [id$="_dgdProdutos"] td:nth-child(10) { margin-left: auto; font-weight: 800; color: var(--verde); font-size: 18px !important; }
  [id$="_dgdProdutos"] td:nth-child(10)::before { content: "R$ "; font-weight: 600; font-size: 13px; }
  [id$="_dgdProdutos"] td:nth-child(15) { flex: 1 0 100%; display: flex !important; gap: 10px; justify-content: flex-end; margin-top: 6px; }
  [id$="_dgdProdutos"] td:nth-child(15) a {
    display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 50%;
    background: #e8edf2; color: var(--texto); font-size: 17px !important; text-decoration: none;
  }
  /* Rodapé da lista: só o Peso Bruto total, num cartão (para o líquido, troque nth-child(2) por nth-child(3)) */
  [id$="_dgdProdutos"] > tbody > tr.DataGridFooter { display: block; margin-top: 4px; }
  [id$="_dgdProdutos"] > tbody > tr.DataGridFooter > td { display: none !important; }
  [id$="_dgdProdutos"] > tbody > tr.DataGridFooter > td:nth-child(2) {
    display: block !important; background: transparent; border-radius: 0; padding: 12px 0 8px !important; border: 0 !important;
    font-size: 14px !important; font-weight: 400; color: var(--suave); text-align: left !important; flex: none;
  }
  [id$="_dgdProdutos"] > tbody > tr.DataGridFooter > td:nth-child(2):has(.em-frete-btn) { display: flex !important; align-items: center; justify-content: space-between; gap: 10px; }
  .em-frete-btn { flex: 0 0 auto; border: 0; border-radius: 10px; background: #e8edf2; color: var(--texto, #1d2a33); font-size: 13px; font-weight: 700; padding: 8px 12px; cursor: pointer; }
  .em-frete-btn:active { background: var(--verde, #1f7a3d); color: #fff; }

  /* ================= Desconto, Acréscimo, Frete, Observações e, por último, TOTAL ================= */
  .tableERP > tbody > tr > td[colspan="4"]:has(> table:not(.dataGrid)) { background: transparent; padding: 0; }
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) { display: block; width: 100%; }
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; width: 100%; padding: 14px; box-sizing: border-box; }
  /* Fundo branco só atrás de Desconto..Observações (linhas 1 a 6); o Total fica fora, no fundo cinza */
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody::before {
    content: ""; grid-area: 1 / 1 / 7 / 3; margin: -14px; background: #fff; border-radius: 16px; box-shadow: var(--sombra);
  }
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody > tr { display: contents; }
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody > tr > td {
    display: block; width: auto !important; padding: 0; min-width: 0;
    font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em;
  }
  /* Linha 1-2: Desconto $ | Desconto % */
  [id$="_trDescontos"] > td:nth-child(1) { grid-area: 1 / 1; }
  [id$="_trDescontos"] > td:nth-child(3) { grid-area: 1 / 2; }
  [id$="_trDescontos"] > td:nth-child(2) { grid-area: 2 / 1; }
  [id$="_trDescontos"] > td:nth-child(4) { grid-area: 2 / 2; }
  /* Linha 3-4: Acréscimo | Frete */
  tr:has([id$="_txtAcrescimos"]) > td:nth-child(1) { grid-area: 3 / 1; padding-top: 8px !important; }
  tr:has([id$="_txtAcrescimos"]) > td:nth-child(3) { grid-area: 3 / 2; padding-top: 8px !important; }
  tr:has([id$="_txtAcrescimos"]) > td:nth-child(2) { grid-area: 4 / 1; }
  tr:has([id$="_txtAcrescimos"]) > td:nth-child(4) { grid-area: 4 / 2; }
  /* Observações */
  tr:has([id$="_txtObservacoes"]) > td:nth-child(1) { grid-area: 5 / 1 / auto / span 2; padding-top: 8px !important; }
  tr:has([id$="_txtObservacoes"]) > td:nth-child(2) { grid-area: 6 / 1 / auto / span 2; }
  /* TOTAL DO PEDIDO: cartão próprio, fora do cartão branco, no fundo cinza, alinhado à esquerda */
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody > tr:has([id$="_txtAcrescimos"]) > td:has(> b) {
    grid-area: 7 / 1 / auto / span 2; text-align: left; background: #fff; color: var(--texto);
    border-radius: 16px; padding: 14px !important; margin: 24px -14px 0; box-shadow: var(--sombra);
    font-size: 0 !important; text-transform: none; letter-spacing: 0;
  }
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody > tr:has([id$="_txtAcrescimos"]) > td:has(> b)::before {
    content: "TOTAL DO PEDIDO"; display: block; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--suave);
  }
  .tableERP > tbody > tr > td[colspan="4"] > table:not(.dataGrid) > tbody > tr:has([id$="_txtAcrescimos"]) > td > b {
    display: block; font-size: 34px !important; font-weight: 800; color: var(--verde); text-align: left;
  }

  /* Desconto/acréscimo geral só no visual: valor do item riscado e o novo ao lado (o sistema não é alterado) */
  [data-em-risca] { text-decoration: line-through; opacity: .6; }
  .em-novo { display: inline-block; margin-left: 6px; font-weight: 700; color: var(--verde, #1f7a3d); text-decoration: none; }

  /* Gravar opaco enquanto faltar cliente ou natureza de operação */
  .tableERP input[id$="_btnGravar"][data-em-bloq] { opacity: .4; filter: grayscale(.5); box-shadow: none; }

  /* ================= Bloco nosso: Tabelas (cada link vira um botão que abre o compartilhar do celular) ================= */
  .em-tabelas { margin: 0; }
  .em-tabelas > .em-tab-tit { display: block; background: #fff; border-radius: 16px; padding: 16px; box-shadow: var(--sombra); font-size: 17px; font-weight: 700; color: var(--texto); cursor: pointer; user-select: none; }
  .em-tabelas > .em-tab-tit::after { content: "›"; float: right; font-size: 26px; line-height: 20px; color: #9aa6b2; }
  .em-tabelas[data-aberto] > .em-tab-tit { border-radius: 16px 16px 0 0; box-shadow: none; padding-bottom: 8px; }
  .em-tabelas[data-aberto] > .em-tab-tit::after { content: "⌄"; line-height: 14px; }
  .em-tab-lista { display: none; background: #fff; border-radius: 0 0 16px 16px; padding: 4px 12px 14px; box-shadow: var(--sombra); }
  .em-tabelas[data-aberto] > .em-tab-lista { display: flex; flex-direction: column; gap: 8px; }
  .em-tab-btn { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 52px; padding: 0 16px; border: 0; border-radius: 12px; background: var(--campo, #f1f4f8); color: var(--texto); font-size: 16px; font-weight: 600; text-align: left; cursor: pointer; }
  .em-tab-btn::after { content: "↗"; font-size: 18px; color: var(--verde, #1f7a3d); }
  .em-tab-btn:active { background: var(--verde, #1f7a3d); color: #fff; }
  .em-tab-btn:active::after { color: #fff; }

  /* ================= Forma de pagamento (só a Detalhada) / Frete ================= */
  .tableERP a.LinkMaisOpcoes {
    display: block; background: #fff; border-radius: 16px; padding: 16px; box-shadow: var(--sombra);
    font-size: 17px; font-weight: 700; color: var(--texto); text-decoration: none;
  }
  .tableERP a.LinkMaisOpcoes::after { content: "›"; float: right; font-size: 26px; line-height: 20px; color: #9aa6b2; }
  .tableERP td > img[src*="seta"], .tableERP td > span > img[src*="seta"] { display: none; }
  /* Quando a seção está aberta, o título e o conteúdo viram um bloco só */
  .tableERP a.LinkMaisOpcoes[data-em-open] { border-radius: 16px 16px 0 0; box-shadow: none; padding-bottom: 8px; position: relative; z-index: 1; }
  .tableERP a.LinkMaisOpcoes[data-em-open]::after { content: "⌄"; line-height: 14px; }
  .PainelMaisOpcoes[data-em-open] { margin-top: 0; border-radius: 0 0 16px 16px; padding-top: 4px; }
  /* Tabelas com align="left" flutuam e o painel não as envolvia: solta. E o bloco Simples/Detalhada (escondido) não deixa espaço */
  .PainelMaisOpcoes table[align] { float: none !important; }
  .PainelMaisOpcoes .r9radio-container:has([id$="_rblTipoFormaPagamento"]) { display: none !important; }
  .PainelMaisOpcoes table:empty, .PainelMaisOpcoes table:not(:has(*)) { display: none !important; }
  /* A Prazo: some a escolha do tipo de parcelas (fica em "Condição Pgto"); o rótulo passa a dizer o que é */
  [id$="_drlParcelasAPrazo"][data-em-hide] { display: none !important; }
  .PainelMaisOpcoes[data-em-open] { height: auto !important; min-height: 0 !important; max-height: none !important; opacity: 1 !important; }
  /* O painel aberto cresce junto com o conteúdo; o fundo branco vai também na tabela de dentro (que contém todos os campos) */
  .tableERP span.style2:has(> .PainelMaisOpcoes[data-em-open]) { display: block; }
  .PainelMaisOpcoes[data-em-open] { display: flow-root !important; float: none !important; position: static !important; contain: none !important; }
  .PainelMaisOpcoes[data-em-open] > table:not(.dataGrid):not(.radio) {
    background: #fff; border-radius: 0 0 16px 16px; padding: 0 0 8px !important; margin: 0 !important; box-shadow: var(--sombra);
  }
  .PainelMaisOpcoes { overflow: visible; max-width: 100%; background: #fff; border-radius: 16px; padding: 12px; margin-top: 8px; box-shadow: var(--sombra); }
  .PainelMaisOpcoes table:not(.dataGrid):not(.radio), .PainelMaisOpcoes table:not(.dataGrid):not(.radio) > tbody,
  .PainelMaisOpcoes table:not(.dataGrid):not(.radio) > tbody > tr, .PainelMaisOpcoes table:not(.dataGrid):not(.radio) > tbody > tr > td { display: block; width: 100% !important; max-width: 100%; padding: 2px 0; }
  .PainelMaisOpcoes td { font-size: 13px; font-weight: 700; color: var(--suave); }
  .PainelMaisOpcoes .RadComboBox { width: 100% !important; }
  .PainelMaisOpcoes select { font-size: 18px !important; }
  /* Forma de pagamento: Banco (caixa de busca) ocupa a largura toda, como os outros campos */
  .PainelMaisOpcoes .RadComboBox { min-width: 100% !important; display: block; }
  .PainelMaisOpcoes input[type="text"] { text-align: left; }
  /* Caixa de busca (Banco, Transportador): o texto e a seta voltam a ficar na mesma linha */
  .PainelMaisOpcoes .RadComboBox.RadComboBox table:not(.dataGrid):not(.radio) { display: table !important; width: 100% !important; table-layout: fixed; }
  .PainelMaisOpcoes .RadComboBox.RadComboBox table:not(.dataGrid):not(.radio) > tbody { display: table-row-group !important; width: auto !important; }
  .PainelMaisOpcoes .RadComboBox.RadComboBox table:not(.dataGrid):not(.radio) > tbody > tr { display: table-row !important; width: auto !important; }
  .PainelMaisOpcoes .RadComboBox.RadComboBox table:not(.dataGrid):not(.radio) > tbody > tr > td { display: table-cell !important; width: auto !important; padding: 0 !important; vertical-align: middle; }
  .PainelMaisOpcoes .RadComboBox.RadComboBox table:not(.dataGrid):not(.radio) > tbody > tr > td.rcbArrowCell { width: 44px !important; text-align: center; }
  .PainelMaisOpcoes .RadComboBox .rcbInput { width: 100% !important; box-sizing: border-box; min-height: 46px; padding-left: 14px !important; }
  /* Campos de data (Data Inicial, Data do pedido): campo + calendário na largura toda */
  :is(td, div, span):has(> input.datepicker), :is(td, div, span):has(> input[type="datetime"]) { display: flex !important; flex-wrap: nowrap; align-items: stretch; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
  /* Dois campos no mesmo bloco (ex.: Parcelas + Condição): um respiro entre eles */
  .PainelMaisOpcoes td > :is(select, .RadComboBox, input[type="text"]) + :is(select, .RadComboBox, input[type="text"]) { margin-top: 10px !important; }
  /* Campos empilhados na mesma célula (Parcelas + data/condição): sempre com respiro entre eles */
  .PainelMaisOpcoes td > :is(select, .RadComboBox) + :not(label):not(br):not(script):not([data-em-hide]) { margin-top: 10px !important; }
  /* Caixa de data com calendário: nunca passa da largura dos outros campos */
  .PainelMaisOpcoes .input-group, .PainelMaisOpcoes .input-group-append { max-width: 100% !important; box-sizing: border-box !important; }
  .PainelMaisOpcoes .input-group { width: 100% !important; overflow: visible; border-radius: 12px; position: relative; }
  .PainelMaisOpcoes .input-group > input { min-width: 0 !important; }
  .PainelMaisOpcoes :is(td, div, span):has(> input.datepicker), .PainelMaisOpcoes :is(td, div, span):has(> input[type="datetime"]) { overflow: hidden; border-radius: 12px; }
  input.datepicker, input[type="datetime"] {
    flex: 1 1 auto; width: auto !important; min-width: 0; box-sizing: border-box; min-height: 50px; font-size: 18px !important;
    background: var(--campo, #f1f4f8) !important; border: 2px solid transparent !important; border-radius: 12px 0 0 12px !important; padding: 8px 14px !important; font-weight: 600;
  }
  :is(td, div, span):has(> input.datepicker) > :not(input), :is(td, div, span):has(> input[type="datetime"]) > :not(input) {
    flex: 0 0 auto; display: flex; align-items: center; justify-content: center; min-height: 50px; padding: 0 16px; border: 0 !important;
    background: var(--campo, #f1f4f8) !important; border-radius: 0 12px 12px 0; box-shadow: none;
  }
  .PainelMaisOpcoes tr:has(> td > [id$="_txtValorDinheiro"]) td:first-child, .PainelMaisOpcoes td:first-child { padding-top: 10px; }
  /* Listas que se abrem (Banco, Cliente, Natureza...): itens grandes e dentro da tela */
  .RadComboBoxDropDown { max-width: 94vw !important; box-sizing: border-box; border-radius: 12px; box-shadow: 0 8px 28px rgba(20,40,60,.22); }
  .RadComboBoxDropDown .rcbItem, .RadComboBoxDropDown .rcbHovered, .RadComboBoxDropDown .rcbDisabled { font-size: 18px !important; padding: 13px 14px !important; white-space: normal; }
  .RadComboBoxDropDown .rcbImage { width: 24px; height: 24px; margin-right: 10px; vertical-align: middle; }
  /* Buscar Transportadora: só o ícone, ao lado de "Entregar" (some quando é "Retirar no Estabelecimento") */
  td:has(> a[id$="_lnkBuscarTransportadora"]) { display: flex !important; flex-wrap: wrap; align-items: center; }
  /* O bloco das opções (com ou sem a caixa extra em volta) some do caminho: Entregar e Retirar viram itens da mesma linha da lupa */
  td:has(> a[id$="_lnkBuscarTransportadora"]) :is(.radio, .r9radio-container, [id$="_rblTipoEntrega"], [id$="_rblTipoEntrega"] > tbody, [id$="_rblTipoEntrega"] > tbody > tr) { display: contents !important; }
  .PainelMaisOpcoes td:has(> a[id$="_lnkBuscarTransportadora"]) table[id$="_rblTipoEntrega"][id] td { display: block; width: auto !important; max-width: none !important; padding: 0 !important; margin: 0 6px 6px 0; }
  .PainelMaisOpcoes td:has(> a[id$="_lnkBuscarTransportadora"]) table[id$="_rblTipoEntrega"][id] td:nth-child(1) { order: 0; }
  .PainelMaisOpcoes td:has(> a[id$="_lnkBuscarTransportadora"]) table[id$="_rblTipoEntrega"][id] td:nth-child(2) { order: 2; flex: 0 0 100%; }
  a[id$="_lnkBuscarTransportadora"] {
    order: 1; display: inline-flex !important; align-items: center; justify-content: center; flex: 0 0 auto; width: 46px !important; height: 46px !important; min-height: 0 !important;
    margin: 0 0 6px 4px !important; padding: 0 !important; border: 0 !important; border-radius: 999px; background: var(--campo, #f1f4f8) !important;
    color: var(--texto, #1d2a33) !important; font-size: 0 !important; box-shadow: none !important; text-decoration: none;
  }
  a[id$="_lnkBuscarTransportadora"] i { font-size: 19px !important; margin: 0 !important; }
  td:has(input[id$="_rblTipoEntrega_1"]:checked) > a[id$="_lnkBuscarTransportadora"] { display: none !important; }
  /* Caixas do painel (Forma, Banco, Transportador, Frete, Volumes...): mesma altura */
  .PainelMaisOpcoes select, .PainelMaisOpcoes input[type="text"], .PainelMaisOpcoes input[type="datetime"], .PainelMaisOpcoes input.form-control, .PainelMaisOpcoes .RadComboBox {
    height: 56px !important; min-height: 56px !important; box-sizing: border-box !important;
  }
  /* Data com ícone de calendário (Data Inicial...): campo + ícone na largura toda, mesma altura e cor das outras caixas */
  .tableERP .input-group { max-width: none !important; }
  .tableERP .input-group .input-group-append { padding: 0; }
  .tableERP .input-group .input-group-append, .tableERP .input-group .input-group-append > * { min-height: 56px; display: flex; align-items: center; }
  .tableERP .input-group .input-group-text { padding: 0 18px; border: 0 !important; background: var(--campo) !important; border-radius: 0 12px 12px 0 !important; }
  .tableERP .input-group .input-group-append { cursor: pointer; }
  .PainelMaisOpcoes .RadComboBox .rcbInput { height: 52px !important; }
  .PainelMaisOpcoes .RadComboBox .rcbArrowCell a { height: 52px !important; }
  /* Caixas de busca (Cliente, Natureza, Banco, Condição...): texto escuro e centralizado, seta igual à das listas */
  .tableERP .RadComboBox.CaixaTexto, .tableERP .RadComboBox.CaixaTextoComboBox { padding: 0 !important; }
  .tableERP .RadComboBox input.rcbInput { color: var(--texto) !important; font-weight: 600; line-height: normal; padding-top: 0 !important; padding-bottom: 0 !important; }
  .PainelMaisOpcoes .RadComboBox .rcbInputCell, .PainelMaisOpcoes .RadComboBox .rcbArrowCell { vertical-align: middle !important; }
  .PainelMaisOpcoes .RadComboBox.RadComboBox table:not(.dataGrid):not(.radio) { height: 100% !important; }
  .PainelMaisOpcoes .RadComboBox.RadComboBox .rcbInputCell input.rcbInput { height: 100% !important; }
  /* Listas com texto longo (ex.: "Contratação do Frete por conta do Remetente (CIF)"): a caixa cresce em vez de cortar o texto */
  .PainelMaisOpcoes select { height: auto !important; padding-top: 10px !important; padding-bottom: 10px !important; }
  .tableERP .RadComboBox .rcbArrowCell a {
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='10'%3E%3Cpath d='M0 0h14L7 10z' fill='%236b7885'/%3E%3C/svg%3E") no-repeat center / 14px 10px !important;
    font-size: 0 !important; display: block !important; width: 44px !important; height: 46px !important; border: 0 !important;
  }
  .tableERP .RadComboBox .rcbArrowCell { width: 44px !important; min-width: 44px; }
  .tableERP .RadComboBox .rcbArrowCell a::before, .tableERP .RadComboBox .rcbArrowCell a::after { content: none !important; }
  /* Painel aberto: sem a linha de sombra entre o título e o conteúdo */
  .PainelMaisOpcoes[data-em-open] { box-shadow: 0 8px 14px -8px rgba(20,40,60,.12) !important; }
  .PainelMaisOpcoes[data-em-open] > table:not(.dataGrid):not(.radio) { box-shadow: none !important; }
  [id$="_btnAdicionar"].btn { width: 100%; min-height: 50px; border-radius: 12px; font-weight: 700; margin: 8px 0; }
  [id$="_pnlFrete"] .d-flex { flex-wrap: wrap; gap: 6px; }
  /* Arquivos (comprovantes): botão Adicionar grande; lista empilhada */
  [id$="_gvwArquivos_lnkAddItem"] {
    display: flex !important; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 52px; margin: 0 !important;
    border-radius: 12px; font-size: 17px; font-weight: 700; background: #eef1f5 !important; color: var(--texto) !important; border: 0 !important; text-decoration: none;
  }
  [id$="_gvwArquivos"], [id$="_gvwArquivos"] thead, [id$="_gvwArquivos"] tbody, [id$="_gvwArquivos"] tr, [id$="_gvwArquivos"] th, [id$="_gvwArquivos"] td { display: block; width: 100% !important; border: 0 !important; }
  [id$="_gvwArquivos"] thead tr:nth-child(2) { display: none; }
  [id$="_gvwArquivos"] tbody tr { background: #f6f8fa; border-radius: 12px; padding: 10px 12px; margin-top: 8px; }
  [id$="_gvwArquivos"] tbody tr:has(> td[colspan]:only-child:not(:has(*))) { display: none; }
  [id$="_gvwArquivos"] td { padding: 4px 0 !important; font-size: 16px; color: var(--texto); font-weight: 600; word-break: break-word; }
  /* Frete: ficam só Transportador, Frete por conta, Quantidade Volumes e Espécie (e o botão Buscar Transportadora).
     Escondidos: Tipo da Entrega, Placa, UF, Expedição, Sequência Entrega, Numeração Volumes, Data/Hora Saída. */
  [id$="_pnlFrete"] td:has(> [id$="_txtPlacaTransportador"]), [id$="_pnlFrete"] td:has(+ td > [id$="_txtPlacaTransportador"]),
  [id$="_pnlFrete"] td:has(> [id$="_txtUFTransportador"]),    [id$="_pnlFrete"] td:has(+ td > [id$="_txtUFTransportador"]),
  [id$="_pnlFrete"] td:has(> [id$="_txtCodExpedicao"]),       [id$="_pnlFrete"] td:has(+ td > [id$="_txtCodExpedicao"]),
  [id$="_pnlFrete"] td:has(> [id$="_txtSequenciaEntrega"]),   [id$="_pnlFrete"] td:has(+ td > [id$="_txtSequenciaEntrega"]),
  [id$="_pnlFrete"] td:has(> [id$="_txtNumeroVolumes"]),      [id$="_pnlFrete"] td:has(+ td > [id$="_txtNumeroVolumes"]),
  [id$="_pnlFrete"] td:has(> [id$="_txtDataSaida"]),          [id$="_pnlFrete"] td:has(+ td > [id$="_txtDataSaida"]) { display: none !important; }
  /* Lista de formas de pagamento adicionadas: cartões */
  [id$="_WUCFormaPagamento_dgd"], [id$="_WUCFormaPagamento_dgd"] > tbody { display: block; width: 100% !important; border: 0 !important; }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr.DataGridHeader { display: none; }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(:has(input:not([type=hidden]):not([type=image]), select, textarea)) {
    display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; background: #f6f8fa; border-radius: 14px; margin: 0 0 8px; padding: 12px 14px;
  }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(:has(input:not([type=hidden]):not([type=image]), select, textarea)) > td {
    display: block; width: auto; padding: 0; border: 0 !important; font-size: 16px; color: var(--texto); font-weight: 600;
  }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter) > td:is(:nth-child(3), :nth-child(5), :nth-child(6), :nth-child(8)) { display: none; }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter) > td:nth-child(4) { margin-left: auto; font-weight: 800; color: var(--verde); font-size: 18px; }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr.DataGridFooter { display: flex; gap: 14px; padding: 4px; font-size: 14px; font-weight: 700; }
  [id$="_WUCFormaPagamento_dgd"] > tbody > tr.DataGridFooter > td { padding: 0; border: 0 !important; background: transparent !important; }

  /* ================= Botões de ação no fim da página (não fixos): em grade, todos visíveis ================= */
  .tableERP > tbody > tr:has([id$="_btnGravar"]) > td {
    order: 9;
    display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; align-items: stretch; overflow: visible; box-sizing: border-box; white-space: normal !important;
    background: #fff; border-radius: 16px; margin: 0; width: 100%; padding: 14px; box-shadow: var(--sombra);
  }
  .tableERP > tbody > tr:has([id$="_btnGravar"]) > td > * { min-width: 0; margin: 0 !important; }
  .tableERP input[id$="_btnGravar"] {
    grid-column: 1 / -1; order: 0; width: 100%; min-width: 0; min-height: 58px; font-size: 19px; font-weight: 800;
    background: var(--verde) !important; color: #fff !important; border: 0 !important; border-radius: 16px; box-shadow: 0 4px 12px rgba(31,122,61,.3);
  }
  .tableERP .BotoesNovo, .tableERP .btn-group > .btn, .tableERP a[id$="_btnImprimir"] {
    width: 100%; min-width: 0; min-height: 58px; padding: 0 4px; font-size: 14px; font-weight: 700; background: #eef1f5 !important; color: var(--texto) !important;
    border: 0 !important; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; text-align: center; box-sizing: border-box;
  }
  /* Copiar e Imprimir vêm como "grupo de botões" (o botão + a setinha do menu): ficam lado a lado, na altura dos outros */
  .tableERP > tbody > tr:has([id$="_btnGravar"]) > td { grid-auto-rows: 58px; grid-template-rows: 78px 58px 58px; }
  .tableERP input[id$="_btnGravar"] { grid-row: 1; align-self: start; height: 58px; }   /* Gravar sozinho em cima, com folga antes dos outros */
  .tableERP .btn-group { display: flex !important; position: relative; height: 58px; width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box; }
  .tableERP .btn-group > .btn { flex: 1 1 0; width: auto; min-width: 0; height: 58px; min-height: 0; white-space: nowrap; overflow: hidden; padding: 0 4px; }
  .tableERP .btn-group > .btn:nth-child(n+2) { flex: 0 0 38px; padding: 0; border-radius: 0 16px 16px 0; }
  .tableERP .btn-group > .btn:has(+ .btn) { border-radius: 16px 0 0 16px; }
  .tableERP .btn-group > .btn::after { display: none; }
  /* Menus que abrem (Copiar, Imprimir): para cima, para não ficarem cortados no fim da página */
  .tableERP > tbody > tr:has([id$="_btnGravar"]) .dropdown-menu { top: auto !important; bottom: 100% !important; transform: none !important; max-width: 80vw; }
  .tableERP > tbody > tr:has([id$="_btnGravar"]) .btn-group:nth-last-child(1) .dropdown-menu, .tableERP > tbody > tr:has([id$="_btnGravar"]) .btn-group:nth-last-child(2) .dropdown-menu { left: auto !important; right: 0 !important; min-width: 0; }

  /* ================= Editar item: linha em edição vira cartão, com botões − e + na quantidade ================= */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) {
    display: flex; flex-wrap: wrap; gap: 8px; background: #fff; border: 2px solid var(--verde); border-radius: 14px; margin: 0 0 8px; padding: 12px 14px;
  }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td {
    display: block; padding: 0; border: 0 !important; width: auto; flex: 1 0 100%; font-size: 15px; text-align: left !important;
  }
  /* Em edição: some o que não se edita (Cód, Ref, Disp, Saldo, Total, Var, Custo, Margem, L.B.) */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:is(:nth-child(1), :nth-child(2), :nth-child(5), :nth-child(7), :nth-child(8), :nth-child(10), :nth-child(11), :nth-child(12), :nth-child(13), :nth-child(14)) { display: none !important; }
  /* Em edição: nome do produto, depois Quantidade, Tabela e Valor, cada um com seu rótulo */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(3) { font-size: 18px !important; font-weight: 800; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(4) { flex: 0 0 auto; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:is(:nth-child(6), :nth-child(8), :nth-child(9))::before {
    display: block; font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; margin: 4px 2px 5px;
  }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(6)::before { content: "Quantidade"; font-size: 12px; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(8)::before { content: "Tabela de preço"; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(9)::before { content: "Valor unitário"; color: var(--suave); }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(6) { display: block; }
  /* Em edição: botões salvar / descartar / excluir bem grandes */
  [id$="_dgdProdutos"] td:nth-child(15) input[type="image"] {
    width: 46px !important; height: 46px !important; padding: 11px; box-sizing: border-box; border-radius: 50%; background: #e8edf2; object-fit: contain;
  }
  [id$="_dgdProdutos"] td:nth-child(15) a { width: 46px; height: 46px; }
  td:has(> .em-step) { display: flex !important; flex-wrap: wrap; align-items: center; gap: 8px; flex: 1 0 100% !important; }
  td:has(> .em-step)::before { flex: 1 0 100%; margin-bottom: 0 !important; }   /* rótulo "Quantidade" numa linha só dele: deixa o campo largo */
  td:has(> .em-step) input { text-align: center; font-size: 24px !important; font-weight: 800; flex: 1 1 0; width: auto !important; min-width: 0; }
  .em-step {
    flex: 0 0 auto; width: 56px; height: 56px; border-radius: 50%; border: 0; background: #e8edf2; color: var(--texto, #1d2a33);
    font-size: 30px; font-weight: 700; line-height: 1; cursor: pointer; padding: 0;
  }
  .em-step:active { background: var(--verde, #1f7a3d); color: #fff; }
  /* Valor unitário + Desc. %: os dois rótulos na mesma linha, os dois campos embaixo (sem vão no meio) */
  [id$="_dgdProdutos"] td:nth-child(9):has(.em-desc) { display: grid !important; grid-template-columns: 1fr 38%; gap: 0 8px; align-items: end; }
  [id$="_dgdProdutos"] td:nth-child(9):has(.em-desc)::before { grid-column: 1; grid-row: 1; margin-bottom: 4px !important; }
  [id$="_dgdProdutos"] td:nth-child(9):has(.em-desc) > input[type="text"]:not([data-em-hide]) { grid-column: 1; grid-row: 2; width: 100% !important; min-width: 0; }
  .em-desc { display: contents; }
  .em-desc span { grid-column: 2; grid-row: 1; margin: 4px 2px 4px; font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; }
  .em-desc input { grid-column: 2; grid-row: 2; width: 100% !important; min-height: 56px; font-size: 20px; font-weight: 700; text-align: center; border: 0; border-radius: 12px; background: #eef1f5; box-sizing: border-box; }
  /* Item em edição mais compacto: sem a linha da unidade (SC), menos espaço entre os blocos, botões − e + um pouco menores */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) { gap: 4px; padding-top: 10px; padding-bottom: 10px; }
  /* Itens já adicionados: o total fica na linha de baixo (preto, um pouco maior), com os ícones na ponta */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]):not([type=image]), select)) > td:nth-child(10) { flex: 1 0 calc(100% - 96px) !important; margin: 0 !important; color: var(--texto) !important; font-size: 17px !important; font-weight: 400 !important; align-self: center; line-height: 26px; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]):not([type=image]), select)) > td:nth-child(10)::before { font-size: 13px; font-weight: 400; color: var(--texto); }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]):not([type=image]), select)) > td:nth-child(15) { flex: 0 0 auto !important; margin-top: 0 !important; margin-left: auto !important; align-self: center; }
  /* Itens já adicionados: ícones de editar e excluir menores */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]):not([type=image]), select)) > td:nth-child(15) { margin-top: 2px !important; gap: 8px; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]):not([type=image]), select)) > td:nth-child(15) :is(a, input[type="image"]) { width: 34px !important; height: 34px !important; padding: 8px !important; font-size: 14px !important; box-sizing: border-box; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):not(:has(input:not([type=hidden]):not([type=image]), select)) > td:nth-child(15) img { width: 100%; height: 100%; }
  /* Em edição: Salvar / Cancelar ao lado da caixa do Valor unitário (ganha uma linha de altura) */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(9) { flex: 1 1 0 !important; min-width: 0; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(15) { flex: 0 0 auto !important; display: flex !important; gap: 8px; margin: 0 !important; align-self: flex-end; justify-content: flex-end; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(15) :is(a, input[type="image"]) { width: 54px !important; height: 54px !important; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(4) { display: none !important; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) .em-step { width: 48px; height: 48px; }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:is(:nth-child(6), :nth-child(8), :nth-child(9))::before { margin: 2px 2px 3px; }
  /* Em edição: a variação (desc./acréscimo) vai junto do rótulo, em cima da caixa; assim a caixa não é empurrada e os botões ficam alinhados com ela */
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(9)[data-em-dp]::before { content: "Valor unitário · " attr(data-em-dp); }
  [id$="_dgdProdutos"] > tbody > tr:not(.DataGridHeader):not(.DataGridFooter):not(.DataGridPager):has(input:not([type=hidden]):not([type=image]), select) > td:nth-child(9)[data-em-dp]::after { content: none !important; display: none !important; }

  /* ================= Listas de escolha (Forma, Status, Vendedor...): caixa moderna, onde o navegador permite ================= */
  /* Cliente (naturezas normais): o cliente se escolhe pela lupa; o código fica escondido e os ícones dividem a largura, com um espaço reservado para a "carinha" que aparece com o cliente escolhido */
  .tableERP input[id$="_txtCodClientes"][type="text"] { display: none !important; }
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > :is([id$="_lnkClientes"], [id$="_lnkPosicaoCliente"], a.em-novo-cli, a.em-consumidor) { flex: 1 1 0 !important; width: auto !important; min-width: 50px; min-height: 56px !important; font-size: 20px; }
  a.em-consumidor { order: 1; display: inline-flex; align-items: center; justify-content: center; background: var(--campo) !important; border: 0 !important; border-radius: 12px; padding: 0; color: var(--verde) !important; font-weight: 600; font-size: 11px !important; text-decoration: none; cursor: pointer; }
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > a.em-consumidor { flex: 0 0 auto !important; min-width: 0; padding: 0 8px; }
  /* "Carinha" que o sistema manda: ao lado do nome do cliente, sem fundo, na linha de baixo */
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > [id$="_lblSituacaoCliente"] { order: 7; flex: 0 0 auto !important; width: auto; display: inline-flex; align-items: center; background: transparent !important; font-size: 22px; padding: 0 4px; }
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child::after { content: ""; order: 5; flex: 0 0 100%; height: 0; margin: -4px 0; }   /* quebra de linha: ícones em cima, nome + carinha embaixo */
  .tableERP > tbody > tr:has([id$="_txtCodClientes"]) > td:last-child > [id$="_drlCodClientes"].RadComboBox { flex: 1 1 0 !important; min-width: 0; }
  /* Natureza 02: o cliente 1 (Consumidor) entra sozinho e escondido; o cartão do Cliente some e aparece o campo "Consumidor Final" que o Elevor abre */
  .tableERP > tbody > tr[data-em-cf] {
    display: block !important; box-sizing: border-box; width: 100%; order: -1;
    background: #fff !important; border-radius: 16px !important; padding: 12px 14px 14px !important; box-shadow: var(--sombra);
  }
  .tableERP > tbody > tr[data-em-cf] > td { display: block; width: 100%; padding: 0; }
  .tableERP > tbody > tr[data-em-cf] > td:first-child { font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; padding: 0 2px 5px; }

  /* Listas de escolha (Status, Empresa, Natureza, Vendedor...): padrão nativo do celular, com a seta do próprio aparelho */
  .tableERP select, .tableERP select::picker(select) { appearance: auto; }
  .tableERP select.em-nat-sel { width: 100% !important; }
  html[data-em-natsel] .tableERP [id$="_drlCodNaturezaOperacao"].RadComboBox { display: none !important; }
  .tableERP select.em-nat-sel, .tableERP select[id$="_drlCodFuncionarios"], .tableERP [id$="_drlCodNaturezaOperacao"] input.rcbInput, .tableERP [id$="_drlCodFuncionarios"] input.rcbInput { font-weight: 400 !important; }
  .tableERP select.em-nat-sel, .tableERP [id$="_drlCodNaturezaOperacao"] input.rcbInput { font-size: 14px !important; padding-left: 10px !important; padding-right: 6px !important; text-overflow: ellipsis; }
  .RadComboBox[id$="AppContentPlaceHolder_drlCodProdutos"] .rcbArrowCell { display: none !important; }
  .RadComboBox[id$="AppContentPlaceHolder_drlCodProdutos"] .rcbInputCell { width: 100% !important; }

  /* Calendário do sistema (datepicker / datetimepicker): volta a ser uma tabela de verdade, do tamanho da tela, por cima de tudo */
  .datepicker-dropdown, .bootstrap-datetimepicker-widget { z-index: 100000 !important; width: min(330px, 94vw) !important; max-width: 94vw; box-sizing: border-box; padding: 8px !important; background: #fff !important; border: 0 !important; border-radius: 16px !important; box-shadow: 0 10px 32px rgba(20,40,60,.28) !important; height: auto !important; min-height: 0 !important; display: block; }
  .datepicker-dropdown[style*="display: none"], .bootstrap-datetimepicker-widget[style*="display: none"] { display: none !important; }
  .datepicker-dropdown table, .bootstrap-datetimepicker-widget table { display: table !important; width: 100% !important; table-layout: fixed; border-collapse: collapse; margin: 0; }
  .datepicker-dropdown thead, .bootstrap-datetimepicker-widget thead { display: table-header-group !important; } .datepicker-dropdown tbody, .bootstrap-datetimepicker-widget tbody { display: table-row-group !important; }
  .datepicker-dropdown tr, .bootstrap-datetimepicker-widget tr { display: table-row !important; width: auto !important; }
  .datepicker-dropdown td, .bootstrap-datetimepicker-widget td, .datepicker-dropdown th, .bootstrap-datetimepicker-widget th { display: table-cell !important; width: auto !important; height: 40px !important; line-height: 40px !important; padding: 0 !important; text-align: center; vertical-align: middle; font-size: 15px; font-weight: 400; box-sizing: border-box; float: none !important; }
  .datepicker-dropdown .datepicker-switch, .bootstrap-datetimepicker-widget .datepicker-switch, .datepicker-dropdown .picker-switch, .bootstrap-datetimepicker-widget .picker-switch { font-size: 16px; font-weight: 700; }
  .datepicker-dropdown td.day, .bootstrap-datetimepicker-widget td.day, .datepicker-dropdown span.month, .bootstrap-datetimepicker-widget span.month, .datepicker-dropdown span.year, .bootstrap-datetimepicker-widget span.year, .datepicker-dropdown span.hour, .bootstrap-datetimepicker-widget span.hour, .datepicker-dropdown span.minute, .bootstrap-datetimepicker-widget span.minute { border-radius: 10px; }
  /* Painéis (Forma de Pagamento, Frete, Arquivos): abrem com uma entrada suave */
  .PainelMaisOpcoes { transition: opacity .25s ease; }
  /* Listas dentro de Forma de Pagamento / Frete: abrem do jeito normal do celular (garante que as opções apareçam) */
  .PainelMaisOpcoes select, .PainelMaisOpcoes select::picker(select), select[id$="_drlStatus"], select[id$="_drlStatus"]::picker(select) { appearance: auto !important; }
  select[id$="_drlStatus"] { width: 100% !important; max-width: 100% !important; height: 50px !important; min-height: 50px !important; font-size: 15px !important; font-weight: 600 !important; box-sizing: border-box !important; }
  .tableERP > tbody > tr:nth-child(4) .input-group { min-width: 0; max-width: 100%; border-radius: 12px; height: 50px; flex-wrap: nowrap; }
  .tableERP > tbody > tr:nth-child(4) .input-group > input { height: 50px; min-width: 0; flex: 1 1 0; width: 0 !important; font-size: 15px !important; padding: 8px 6px 8px 12px !important; }
  .tableERP > tbody > tr:nth-child(4) input[id$="_txtData"] { font-size: 15px !important; padding-left: 12px !important; padding-right: 6px !important; }
  .tableERP > tbody > tr:nth-child(4) .input-group-append { flex: 0 0 auto; display: flex; }
  .tableERP > tbody > tr:nth-child(4) .input-group-append .input-group-text, .tableERP > tbody > tr:nth-child(4) .input-group > :not(input):not(.datepicker):not(.datepicker-dropdown):not([class*="picker"]) { min-height: 50px !important; height: 50px; padding: 0 10px !important; }
  .PainelMaisOpcoes select option { display: block !important; padding: revert !important; background: revert !important; color: revert !important; font-size: 18px; }

  /* Caixa travada (só uma opção possível): cinza claro, sem seta, não abre */
  .tableERP .RadComboBox[data-em-lock] { background: #f7f8fa !important; pointer-events: none; }
  .tableERP .RadComboBox[data-em-lock] input.rcbInput { color: #98a3af !important; }
  .tableERP .RadComboBox[data-em-lock] .rcbArrowCell a { background-image: none !important; }

  html, body { overflow-anchor: none; scroll-behavior: auto !important; }
  [data-em-hide], [data-em-vazio] { display: none !important; }

  /* Calendário que abre ao tocar na data: por cima de tudo e dentro da tela */
  .datepicker-dropdown, .ui-datepicker, .bootstrap-datetimepicker-widget, .daterangepicker, .flatpickr-calendar { z-index: 2000000 !important; max-width: 96vw; font-size: 17px; }
  .ui-datepicker { width: 92vw !important; }

  /* ================= JANELAS (consulta de cliente, produtos...) ================= */
  .modal[data-css] {
    min-width: 0 !important; width: 94vw !important; max-width: 94vw !important;
    left: 3vw !important; margin-left: 0 !important; transform: none !important;
    max-height: 92vh; overflow-y: auto; border-radius: 18px; box-sizing: border-box;
  }
  /* Consulta de produtos: tipo de busca fica sempre em "Qualquer" (padrão); as opções somem */
  [id$="_rblTipoChave"] { display: none !important; }
  .modal[data-css] .modal-header { padding: 14px 16px 6px; }
  .modal[data-css] .modal-title { font-size: 20px; font-weight: 800; }
  .modal[data-css] .modal-body { padding: 8px 14px 16px; }
  .modal[data-css] .close { font-size: 22px; padding: 8px 12px; }
  .modal[data-css] .col-md-10.offset-md-1.d-flex { gap: 8px; flex-wrap: wrap; }
  .modal[data-css] .btn-primary, .modal[data-css] input[type="submit"].btn { min-height: 48px; border-radius: 12px; font-weight: 700; }
  .modal[data-css] input[type="text"], .modal[data-css] select {
    width: 100% !important; box-sizing: border-box; min-height: 50px; font-size: 18px !important; padding: 8px 14px !important;
    background: var(--campo, #f1f4f8) !important; border: 2px solid transparent !important; border-radius: 12px !important;
  }
  /* Lista de resultados (Telerik): cada resultado vira um cartão */
  .modal .RadGrid, .modal .rgMasterTable { width: 100% !important; max-width: 100%; border: 0 !important; }
  .modal .rgMasterTable, .modal .rgMasterTable > tbody { display: block; }
  .modal .rgMasterTable > thead, .modal .rgMasterTable > colgroup, .modal .rgHeaderDiv { display: none !important; }
  .modal .rgMasterTable > tbody > tr.rgRow, .modal .rgMasterTable > tbody > tr.rgAltRow {
    display: flex; flex-wrap: wrap; gap: 2px 10px; background: #f6f8fa !important; border-radius: 14px; margin: 0 0 8px; padding: 12px 14px; cursor: pointer;
  }
  .modal .rgMasterTable > tbody > tr.rgRow > td, .modal .rgMasterTable > tbody > tr.rgAltRow > td {
    display: block; border: 0 !important; padding: 0 !important; font-size: 15px; color: var(--suave, #6b7885); background: transparent !important; width: auto !important;
  }
  .modal .rgMasterTable td.rgExpandCol, .modal .rgMasterTable td.rgGroupCol { display: none !important; }
  .modal .rgMasterTable td.rgExpandCol + td { font-size: 13px; }                                   /* código */
  .modal .rgMasterTable td.rgExpandCol + td + td { flex: 1 0 100%; order: -1; font-size: 17px; font-weight: 800; color: var(--texto, #1d2a33); } /* nome */
  .modal .rgPager, .modal .rgPager table, .modal .rgPager td { display: block; width: 100% !important; text-align: center; }
  .modal .table-responsive { overflow: visible; }
  /* Páginas (1 2 3 ...) embaixo da lista, e não em cima */
  .modal .RadGrid { display: flex; flex-direction: column; }
  .modal .RadGrid > * { order: 1; }
  .modal .RadGrid > .rgPager, .modal .RadGrid > .rgTopPager, .modal .RadGrid > [class*="rgPager"] { order: 9; margin-top: 8px; }

  /* Pesquisa de clientes: o campo "Registros" sobe para a linha do botão Pesquisar (posição ajustada por script) */
  .modal[data-css] .modal-body { position: relative; }
  [data-em-reg] { display: none !important; }
  [data-em-ocultar] { display: none !important; }
  .modal[data-css] .modal-body > .form-group.row, .modal[data-css] .modal-body .form-group.row.mb-4 { margin: 0 0 8px !important; padding: 0 !important; }
  .modal[data-css] .modal-body .form-group.row > [class*="col-"] { padding-left: 0 !important; padding-right: 0 !important; max-width: 100% !important; flex: 0 0 100% !important; margin-left: 0 !important; }
  .modal[data-css] .modal-body { padding-top: 12px !important; }
  [data-em-linha] { display: flex !important; flex-wrap: wrap !important; align-items: center; gap: 8px; width: 100% !important; max-width: 100% !important; margin: 0 !important; padding: 0 !important; flex: 0 0 100% !important; box-sizing: border-box; }
  [data-em-linha] > [id$="_modalClientes_txtPesquisaModalClientes"] { flex: 1 1 140px !important; min-width: 0 !important; width: auto !important; max-width: none !important; }
  [data-em-linha] > [id$="_modalClientes_btnPesquisar"] { flex: 0 0 auto !important; width: auto !important; margin: 0 !important; min-height: 50px !important; padding: 0 14px !important; font-size: 15px !important; }
  [data-em-linha] > [id$="_modalClientes_txtPesquisaModalClientes"] { font-size: 16px !important; }
  [data-em-linha] > .em-reg-esp { font-size: 14px !important; }
  [data-em-linha] > .em-reg-esp { flex: 1 0 100% !important; margin: 0 !important; }
  [data-em-linha] > .em-reg-esp select { flex: 0 0 90px; }
  /* Pesquisa de clientes: caixa no topo com o botão menor ao lado; a quantidade de registros fica numa linha embaixo */
  .modal[data-css] [id$="_modalClientes_txtPesquisaModalClientes"] { flex: 1 1 0 !important; min-width: 0 !important; width: auto !important; }
  .modal[data-css] [id$="_modalClientes_btnPesquisar"] { flex: 0 0 auto !important; width: auto !important; min-height: 50px !important; padding: 0 16px !important; font-size: 15px !important; }
  .em-reg-esp { flex: 1 0 100%; margin: 6px 0 0 !important; }
  .em-reg-esp { display: flex; align-items: center; gap: 8px; margin-left: 8px; font-size: 15px; color: var(--texto, #1d2a33); }
  .modal[data-css] .em-reg-esp select { width: 90px !important; min-height: 48px !important; }

  /* Janela do cadastro de cliente por cima do pedido (tela cheia) */
  body.em-modal-aberto { overflow: hidden !important; }
  .em-modal { position: fixed; inset: 0; z-index: 2000001; background: #eef1f5; display: flex; flex-direction: column; }
  .em-modal-barra { flex: 0 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; background: #fff; box-shadow: 0 2px 10px rgba(20,40,60,.12); font-size: 18px; }
  .em-modal-barra > span { display: flex; align-items: center; gap: 12px; }
  .em-modal-fora { font-size: 13px; color: #6b7885; text-decoration: underline; }
  .em-modal-fechar { border: 0; border-radius: 999px; background: #1f7a3d; color: #fff; font-size: 16px; font-weight: 700; padding: 10px 18px; }
  .em-modal-quadro { flex: 1 1 auto; width: 100%; border: 0; background: #eef1f5; }

  /* Consulta de produtos: cada produto vira um cartão (o nome em destaque; código, marca etc. em cima de cada valor) */
  [id$="_pnlConsultaProdutos"] .table-responsive { overflow: visible !important; }
  [id$="_pnlConsultaProdutos"] table.datagrid, [id$="_pnlConsultaProdutos"] table.datagrid > tbody { display: block; width: 100% !important; border: 0 !important; }
  [id$="_pnlConsultaProdutos"] table.datagrid > thead { display: none !important; }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; background: #f6f8fa; border-radius: 14px; margin: 0 0 8px; padding: 12px 14px; border: 0 !important;
  }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr > td { display: none; width: auto !important; padding: 0 !important; border: 0 !important; font-size: 15px; color: var(--texto, #1d2a33); text-align: left !important; }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr > td[data-em-v] { display: block; }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr > td[data-em-l]:not([data-em-titulo]):not([data-em-l=""])::before {
    content: attr(data-em-l); display: block; font-size: 11px; font-weight: 700; color: #9aa6b2; text-transform: uppercase; letter-spacing: .04em;
  }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr > td[data-em-titulo] { flex: 1 0 100%; order: -1; font-size: 17px; font-weight: 800; line-height: 1.25; }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr > td[data-em-titulo] a { font-size: 17px; font-weight: 800; }
  [id$="_pnlConsultaProdutos"] table.datagrid > tbody > tr:has(> td[colspan]) { background: transparent; padding: 4px 0; justify-content: center; }
}

/* ============================================================================================
   CADASTRO DE CLIENTES (CD_Clientes.aspx) - versão simplificada: só o essencial
   Nome, CPF/CNPJ (+ consulta Sefaz), Fantasia, Inscrição, Endereço, Telefone e E-mail.
   Tudo continua na página (só escondido), para o Gravar funcionar igual.
   ============================================================================================ */
@media (max-width: 820px) {
  html.em-clientes {
    --verde: #1f7a3d; --texto: #1d2a33; --suave: #6b7885; --campo: #f1f4f8;
    --sombra: 0 1px 2px rgba(20,40,60,.06), 0 4px 14px rgba(20,40,60,.06);
  }
  html.em-clientes body, html.em-clientes main, html.em-clientes .animsition { background: #eef1f5 !important; color: var(--texto); }

  /* Abas (Principal, Endereços, Dados adicionais...): viram uma faixa de botões que rola de lado */
  html.em-clientes ul.nav-tabs.tabs-scrollable {
    display: flex; flex-wrap: nowrap; gap: 8px; overflow-x: auto; border: 0; padding: 2px 0 10px; margin: 0; scrollbar-width: none;
  }
  html.em-clientes ul.nav-tabs.tabs-scrollable::-webkit-scrollbar { display: none; }
  html.em-clientes ul.nav-tabs .nav-item { flex: 0 0 auto; margin: 0; }
  html.em-clientes ul.nav-tabs .nav-link {
    border: 0 !important; border-radius: 999px; background: #fff; padding: 10px 16px; font-size: 15px; font-weight: 600; color: var(--texto); white-space: nowrap; box-shadow: var(--sombra);
  }
  html.em-clientes ul.nav-tabs .nav-item.active .nav-link { background: var(--verde); color: #fff !important; }
  html.em-clientes ul.nav-tabs .nav-item, html.em-clientes ul.nav-tabs .nav-item.active, html.em-clientes ul.nav-tabs .nav-link, html.em-clientes ul.nav-tabs .nav-link::after, html.em-clientes ul.nav-tabs .nav-item::after { border-bottom: 0 !important; box-shadow: none; }
  html.em-clientes ul.nav-tabs .nav-link { box-shadow: var(--sombra) !important; }
  html.em-clientes ul.nav-tabs.tabs-scrollable { position: relative !important; width: 100% !important; left: auto !important; top: auto !important; height: auto !important; min-height: 0 !important; }
  html.em-clientes .form-group.row:has(> .col-12 > ul.nav-tabs) { display: block; margin: 0 0 10px; }
  html.em-clientes .form-group.row:has(> .col-12 > ul.nav-tabs) > .col-12 { padding: 0; max-width: 100%; }
  html.em-clientes .page-title-sm { display: block !important; line-height: 1.2; }
  html.em-clientes [id$="_lblDescricaoClientesHeader"], html.em-clientes .row.mt-1.mb-1.ml-3 { display: none; }

  /* Dentro da janela do pedido: sem o cabeçalho do sistema nem o título (a janela já tem o dela) */
  html.em-clientes.em-embutido header.header, html.em-clientes.em-embutido .page-title-sm, html.em-clientes.em-embutido footer { display: none !important; }
  html.em-clientes.em-embutido main { padding-top: 6px !important; }

  /* Só estas abas: Principal, Endereços, Dados adicionais e Inscrições */
  html.em-clientes.em-clientes ul.nav-tabs > li.nav-item:not([id$="_liPrincipal"]):not([id$="_liEnderecos"]):not([id$="_liDadosAdicionais"]):not([id$="_liInscricoes"]) { display: none !important; }
  html.em-clientes .em-aba:not(:has(*)) { display: none; }

  /* Cartão branco com tudo da aba aberta */
  html.em-clientes .em-aba { background: #fff; border-radius: 16px; padding: 16px 14px 8px; box-shadow: var(--sombra); }
  html.em-clientes .em-aba .form-group.row { display: block; margin: 0 0 12px; }
  html.em-clientes .em-aba .form-group.row > * {
    display: block; width: 100%; max-width: 100%; flex: none; margin-left: 0 !important; padding: 0 !important;
  }
  html.em-clientes .em-aba .d-flex, html.em-clientes .em-aba .d-inline-flex { display: flex !important; gap: 8px; align-items: center; }

  /* Rótulos pequenos em cima de cada campo */
  html.em-clientes .em-aba label.col-form-label, html.em-clientes .em-aba span.col-form-label {
    font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; padding: 0 2px 5px !important; margin: 0;
  }
  html.em-clientes .em-aba legend { font-size: 16px; font-weight: 800; color: var(--texto); border: 0; margin: 18px 0 6px; padding: 0; width: auto; }
  html.em-clientes .em-aba br { display: none; }

  /* Campos grandes, cinza claro, iguais aos do pedido */
  html.em-clientes .em-aba input.form-control, html.em-clientes .em-aba select.form-control {
    width: 100% !important; max-width: 100% !important; box-sizing: border-box; height: 56px; min-height: 56px; font-size: 18px; font-weight: 600; padding: 8px 14px;
    background: var(--campo); border: 2px solid transparent; border-radius: 12px; color: var(--texto); box-shadow: none; outline: 0;
  }
  html.em-clientes .em-aba input.form-control:focus, html.em-clientes .em-aba select.form-control:focus { background: #fff; border-color: var(--verde); }
  html.em-clientes .em-aba .RadComboBox {
    width: 100% !important; min-width: 0 !important; height: 56px; box-sizing: border-box; padding: 0 !important;
    background: var(--campo) !important; border: 2px solid transparent !important; border-radius: 12px !important; display: block;
  }
  html.em-clientes .em-aba .RadComboBox table { width: 100% !important; height: 100% !important; table-layout: fixed; border: 0; }
  html.em-clientes .em-aba .RadComboBox td { background: transparent !important; border: 0 !important; padding: 0 !important; vertical-align: middle; }
  html.em-clientes .em-aba .RadComboBox td.rcbArrowCell { width: 44px !important; }
  html.em-clientes .em-aba .RadComboBox input.rcbInput {
    width: 100% !important; box-sizing: border-box; height: 100% !important; background: transparent !important; border: 0 !important;
    font-size: 18px !important; font-weight: 600; color: var(--texto) !important; padding: 0 12px !important;
  }
  html.em-clientes .em-aba .RadComboBox .rcbArrowCell a {
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='10'%3E%3Cpath d='M0 0h14L7 10z' fill='%236b7885'/%3E%3C/svg%3E") no-repeat center / 14px 10px !important;
    font-size: 0 !important; display: block !important; width: 44px !important; height: 46px !important; border: 0 !important;
  }
  html.em-clientes .em-aba .RadComboBox .rcbArrowCell a::before, html.em-clientes .em-aba .RadComboBox .rcbArrowCell a::after { content: none !important; }

  /* Pessoa Física / Jurídica: botões de escolha */
  html.em-clientes .em-aba table.radio, html.em-clientes .em-aba table.radio tbody, html.em-clientes .em-aba table.radio tr { display: block; width: auto; }
  html.em-clientes .em-aba table.radio td { display: inline-block; width: auto; padding: 0 !important; margin: 0 6px 6px 0; }
  html.em-clientes .em-aba .radio input[type="radio"] { display: none !important; }
  html.em-clientes .em-aba .radio label::before, html.em-clientes .em-aba .radio label::after { display: none !important; content: none !important; }
  html.em-clientes .em-aba .radio label { display: inline-block; padding: 10px 22px; border-radius: 999px; background: var(--campo); font-size: 17px; font-weight: 600; margin: 0; color: var(--texto); }
  html.em-clientes .em-aba .radio input:checked + label { background: var(--verde); color: #fff; }

  /* Botão "Consultar no Sefaz" e busca de CEP */
  html.em-clientes [id$="_lnkConsultarSefaz"] {
    display: flex !important; align-items: center; justify-content: center; gap: 6px; width: 100%; min-height: 52px; margin: 8px 0 0 !important; padding: 0 16px;
    border: 0 !important; border-radius: 12px; background: #eef1f5 !important; color: var(--texto) !important; font-size: 16px; font-weight: 700; text-decoration: none;
  }
  /* Consultas por CPF/CNPJ (Sefaz e, na pessoa Jurídica, Receita Federal): um botão embaixo do outro, na largura toda */
  html.em-clientes .em-aba [id$="_divConsultaCpfCnpj"] { flex-direction: column !important; align-items: stretch !important; gap: 8px; margin-top: 8px; }
  html.em-clientes .em-aba [id$="_divConsultaCpfCnpj"] a.btn, html.em-clientes .em-aba [id$="_divConsultaCpfCnpj"] a {
    display: flex !important; align-items: center; justify-content: center; gap: 6px; width: 100% !important; max-width: 100%; min-height: 52px; margin: 0 !important; padding: 0 16px;
    border: 0 !important; border-radius: 12px; background: #eef1f5 !important; color: var(--texto) !important; font-size: 16px !important; font-weight: 700 !important; text-decoration: none; white-space: normal; box-sizing: border-box;
  }
  html.em-clientes [id$="_lnkBuscaCEP"] {
    flex: 0 0 56px; width: 56px; height: 56px; margin: 0 !important; padding: 0; display: inline-flex !important; align-items: center; justify-content: center;
    border: 0 !important; border-radius: 12px; background: var(--campo) !important; color: var(--texto) !important;
  }

  /* O que some (continua na página, só escondido): imagem, código, ativo, tipo, RG, sexo/nascimento, inscrição municipal,
     documento exterior, atividade fiscal, contribuinte ICMS, ponto de referência, datas de cadastro */
  html.em-clientes.em-clientes [id$="_divImagens"], html.em-clientes.em-clientes label:has(+ [id$="_divImagens"]),
  html.em-clientes.em-clientes span.checkbox:has([id$="_chkAtivo"]),
  html.em-clientes.em-clientes .em-aba > .form-group.row.align-items-end > .col-4,
  html.em-clientes.em-clientes .form-group.row:has([id$="_chkCliente"]),
  html.em-clientes.em-clientes [id$="_divDadosRG"], html.em-clientes.em-clientes [id$="_divDataNascSexo"],
  html.em-clientes.em-clientes label:has(+ div > [id$="_txtInscricaoMunicipal"]), html.em-clientes.em-clientes div:has(> [id$="_txtInscricaoMunicipal"]),
  html.em-clientes.em-clientes [id$="_lblDocumentoExterior"], html.em-clientes.em-clientes [id$="_divDocumentoExterior"],
  html.em-clientes.em-clientes [id$="_lblAtividadeFiscal"], html.em-clientes.em-clientes [id$="_divAtividadeFiscal"],
  html.em-clientes.em-clientes [id$="_divContribuinteICMS"],
  html.em-clientes.em-clientes label:has(+ div > [id$="_txtPontoReferencia"]), html.em-clientes.em-clientes div:has(> [id$="_txtPontoReferencia"]),
  html.em-clientes.em-clientes .form-group.row:has([id$="_lbldataCadastro"]),
  html.em-clientes.em-clientes [id$="_btnImpressao"], html.em-clientes.em-clientes [id$="_btnConsultaCidadeExtensao"], html.em-clientes.em-clientes [id$="_lblIMP"] { display: none !important; }

  /* Telefones e e-mails: botão Adicionar grande; itens em cartões */
  html.em-clientes [id$="_gvwTelefones"], html.em-clientes [id$="_gvwEmail"] { display: block; width: 100% !important; border: 0 !important; }
  html.em-clientes [id$="_gvwTelefones"] thead, html.em-clientes [id$="_gvwTelefones"] tbody, html.em-clientes [id$="_gvwTelefones"] tr, html.em-clientes [id$="_gvwTelefones"] th, html.em-clientes [id$="_gvwTelefones"] td,
  html.em-clientes [id$="_gvwEmail"] thead, html.em-clientes [id$="_gvwEmail"] tbody, html.em-clientes [id$="_gvwEmail"] tr, html.em-clientes [id$="_gvwEmail"] th, html.em-clientes [id$="_gvwEmail"] td { display: block; width: 100% !important; border: 0 !important; padding: 0; }
  html.em-clientes [id$="_gvwTelefones"] thead tr.d-none, html.em-clientes [id$="_gvwEmail"] thead tr.d-none { display: none !important; }
  html.em-clientes [id$="_gvwTelefones_lnkAddItem"], html.em-clientes [id$="_gvwEmail_lnkAddItem"] {
    display: flex !important; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 52px; margin: 0 !important; border: 0 !important; border-radius: 12px;
    background: #eef1f5 !important; color: var(--texto) !important; font-size: 16px; font-weight: 700; text-decoration: none;
  }
  html.em-clientes [id$="_gvwTelefones"] tbody tr:not(:has(> td[colspan])), html.em-clientes [id$="_gvwEmail"] tbody tr:not(:has(> td[colspan])) {
    display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; background: #f6f8fa; border-radius: 12px; padding: 10px 12px; margin-top: 8px;
  }
  html.em-clientes [id$="_gvwTelefones"] tbody tr:not(:has(> td[colspan])) > td, html.em-clientes [id$="_gvwEmail"] tbody tr:not(:has(> td[colspan])) > td { width: auto !important; font-size: 16px; font-weight: 600; }
  html.em-clientes [id$="_gvwTelefones"] td[colspan], html.em-clientes [id$="_gvwEmail"] td[colspan] { font-size: 14px; color: var(--suave); padding: 8px 2px; }

  /* Botões do fim da página: Gravar grande, depois Novo, Consultar, Excluir */
  html.em-clientes [id$="_uppBotoes"] .col-12.text-center { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: #fff; border-radius: 16px; padding: 14px; box-shadow: var(--sombra); }
  html.em-clientes [id$="_uppBotoes"] input.btn { width: 100%; min-width: 0; min-height: 56px; margin: 0 !important; border: 0; border-radius: 16px; font-size: 15px; font-weight: 700; background: #eef1f5; color: var(--texto); }
  html.em-clientes [id$="_btnGravar"] { grid-column: 1 / -1; min-height: 58px !important; font-size: 19px !important; font-weight: 800 !important; background: var(--verde) !important; color: #fff !important; box-shadow: 0 4px 12px rgba(31,122,61,.3); }
  html.em-clientes [id$="_uppBotoes"] { margin-top: 12px; }
  html.em-clientes [id$="_uppBotoes"] .form-group.row { margin: 0 !important; display: block; }
}

/* ============================================================================================
   CONSULTA DE PEDIDOS (CL_Pedidos.aspx) - filtros num cartão e pedidos em cartões
   ============================================================================================ */
@media (max-width: 820px) {
  html.em-consulta {
    --verde: #1f7a3d; --texto: #1d2a33; --suave: #6b7885; --campo: #f1f4f8;
    --sombra: 0 1px 2px rgba(20,40,60,.06), 0 4px 14px rgba(20,40,60,.06);
  }
  html.em-consulta body, html.em-consulta main, html.em-consulta .animsition { background: #eef1f5 !important; color: var(--texto); }
  html.em-consulta .page-title-sm { display: block !important; font-size: 24px !important; font-weight: 800; padding: 10px 14px 4px; }
  html.em-consulta .scroll-container, html.em-consulta footer { display: none !important; }
  html.em-consulta, html.em-consulta body { overflow-x: clip !important; max-width: 100vw !important; }

  /* ---- Filtros: um cartão branco, rótulo pequeno em cima de cada campo ---- */
  html.em-consulta main .container { max-width: 100% !important; margin: 0 12px 12px; width: auto !important; background: #fff; border-radius: 16px; padding: 16px 14px 8px; box-shadow: var(--sombra); box-sizing: border-box; }
  html.em-consulta main .container .form-group.row { display: block; margin: 0 0 12px; }
  html.em-consulta main .container .form-group.row > * { display: block; width: 100%; max-width: 100%; flex: none; margin-left: 0 !important; padding: 0 !important; }
  html.em-consulta main .container .d-flex, html.em-consulta main .container .d-inline-flex { display: flex !important; gap: 8px; align-items: center; }
  html.em-consulta main .container label.col-form-label { font-size: 12px; font-weight: 700; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; padding: 0 2px 5px !important; margin: 0; }
  html.em-consulta main .container input.form-control, html.em-consulta main .container select.form-control {
    width: 100% !important; max-width: 100% !important; box-sizing: border-box; height: 56px; min-height: 56px; font-size: 18px; font-weight: 600; padding: 8px 14px;
    background: var(--campo); border: 2px solid transparent; border-radius: 12px; color: var(--texto); box-shadow: none; outline: 0;
  }
  html.em-consulta main .container input.form-control:focus { background: #fff; border-color: var(--verde); }
  html.em-consulta main .container .RadComboBox {
    width: 100% !important; min-width: 0 !important; height: 56px; box-sizing: border-box; padding: 0 !important;
    background: var(--campo) !important; border: 2px solid transparent !important; border-radius: 12px !important; display: block;
  }
  html.em-consulta main .container .d-inline-flex > .RadComboBox { flex: 1 1 0; width: auto !important; }
  html.em-consulta main .container .RadComboBox table { width: 100% !important; height: 100% !important; table-layout: fixed; border: 0; }
  html.em-consulta main .container .RadComboBox td { background: transparent !important; border: 0 !important; padding: 0 !important; vertical-align: middle; }
  html.em-consulta main .container .RadComboBox td.rcbArrowCell { width: 44px !important; }
  html.em-consulta main .container .RadComboBox input.rcbInput { width: 100% !important; box-sizing: border-box; height: 100% !important; background: transparent !important; border: 0 !important; font-size: 18px !important; font-weight: 600; color: var(--texto) !important; padding: 0 12px !important; }
  html.em-consulta main .container .RadComboBox .rcbArrowCell a {
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='10'%3E%3Cpath d='M0 0h14L7 10z' fill='%236b7885'/%3E%3C/svg%3E") no-repeat center / 14px 10px !important;
    font-size: 0 !important; display: block !important; width: 44px !important; height: 46px !important; border: 0 !important;
  }
  html.em-consulta main .container .RadComboBox .rcbArrowCell a::before, html.em-consulta main .container .RadComboBox .rcbArrowCell a::after { content: none !important; }
  /* Botões pequenos ao lado dos campos (>>, lupa): quadrados */
  html.em-consulta main .container .d-inline-flex > a.btn, html.em-consulta main .container .d-inline-flex > .btn {
    flex: 0 0 56px; width: 56px; height: 56px; margin: 0 !important; padding: 0; display: inline-flex !important; align-items: center; justify-content: center;
    border: 0 !important; border-radius: 12px; background: var(--campo) !important; color: var(--texto) !important;
  }
  /* Período: duas datas lado a lado, opções embaixo */
  html.em-consulta main .container .flex-gap-center { display: grid !important; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; }
  html.em-consulta main .container .flex-gap-center > label.col-form-label { padding: 0 !important; text-transform: none; font-size: 15px; }
  html.em-consulta main .container .flex-gap-center > table { grid-column: 1 / -1; }
  /* Cada data: a caixa e o ícone do calendário lado a lado, na mesma linha */
  html.em-consulta main .container .flex-gap-center > :not(label):not(table):not(input) { display: flex !important; flex-wrap: nowrap !important; align-items: stretch; min-width: 0; width: 100%; }
  html.em-consulta main .container .flex-gap-center > :not(label):not(table):not(input) input { flex: 1 1 auto !important; width: auto !important; min-width: 0; border-radius: 12px 0 0 12px !important; }
  html.em-consulta main .container .flex-gap-center > :not(label):not(table):not(input) > :not(input) {
    flex: 0 0 auto; display: flex !important; align-items: center; justify-content: center; height: 56px; min-width: 48px; box-sizing: border-box; padding: 0 12px;
    border: 0 !important; border-radius: 0 12px 12px 0 !important; background: var(--campo) !important; margin: 0 !important;
  }
  /* Opções (Todos / Compra / Venda ...): botões de escolha */
  html.em-consulta main .container table.radio, html.em-consulta main .container table.radio tbody, html.em-consulta main .container table.radio tr { display: block; width: auto; }
  html.em-consulta main .container table.radio td { display: inline-block; width: auto; padding: 0 !important; margin: 0 6px 6px 0; }
  html.em-consulta main .container .radio input[type="radio"] { display: none !important; }
  html.em-consulta main .container .radio label::before, html.em-consulta main .container .radio label::after { display: none !important; content: none !important; }
  html.em-consulta main .container .radio label { display: inline-block; padding: 10px 20px; border-radius: 999px; background: var(--campo); font-size: 16px; font-weight: 600; margin: 0; color: var(--texto); }
  html.em-consulta main .container .radio input:checked + label { background: var(--verde); color: #fff; }
  /* Mais Opções, Pesquisar, Novo */
  html.em-consulta [id$="_lnkMaisOpcoesConsulta"] { display: flex !important; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 52px; border: 0 !important; border-radius: 12px; background: #eef1f5 !important; color: var(--texto) !important; font-weight: 700; }
  html.em-consulta main .container .form-group.row:has(> .col-md-12.text-center) > .col-md-12 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  html.em-consulta [id$="_btnPesquisar"]:not([id*="modal"]):not([id*="Modal"]) { min-height: 58px; border: 0; border-radius: 16px; font-size: 18px; font-weight: 800; background: var(--verde) !important; color: #fff !important; box-shadow: 0 4px 12px rgba(31,122,61,.3); }
  html.em-consulta [id$="_btnNovo"] { min-height: 58px; border: 0; border-radius: 16px; font-size: 18px; font-weight: 700; background: #eef1f5 !important; color: var(--texto) !important; }

  /* ---- Lista de pedidos: cada pedido vira um cartão ---- */
  html.em-consulta main .container-fluid { padding: 0 12px !important; }
  html.em-consulta table[id$="_gvwPedidos"], html.em-consulta table[id$="_gvwPedidos"] > tbody { display: block; width: 100% !important; border: 0 !important; background: transparent; }
  html.em-consulta table[id$="_gvwPedidos"] > thead { display: none; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr {
    display: flex; flex-wrap: wrap; align-items: center; gap: 4px 0; background: #fff; border-radius: 16px; padding: 12px 14px; margin: 0 0 10px; box-shadow: var(--sombra); border: 0;
  }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr > td { display: block; width: auto; border: 0 !important; padding: 0 !important; font-size: 14px; color: var(--suave); background: transparent !important; white-space: normal; }
  /* Nº (esquerda) e valor (direita) */
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(1) { order: 1; flex: 1 1 auto; font-size: 20px; font-weight: 800; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(1) a { color: var(--texto); text-decoration: none; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(1) a::before { content: "Pedido "; font-weight: 600; font-size: 14px; color: var(--suave); }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(15) { order: 2; font-size: 20px; font-weight: 800; color: var(--verde); text-align: right; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(15)::before { content: "R$ "; font-size: 13px; font-weight: 600; }
  /* Cliente */
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(4) { order: 3; flex: 0 0 100%; font-size: 16px; font-weight: 700; color: var(--texto); }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(4) a { margin-left: 6px; }
  /* Data · Cidade/UF · Vendedor */
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(2) { order: 4; margin-right: 10px; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(5) { order: 5; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(5)::after { content: "/"; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(6) { order: 6; margin-right: 10px; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(7) { order: 7; }
  /* Status, situação e ações */
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(9) { order: 8; flex: 0 0 auto; margin: 6px 6px 0 0; padding: 3px 8px !important; border-radius: 4px; background: #dfe9f5 !important; color: #1c5fa8; font-weight: 700; font-size: 13px; line-height: 1.3; align-self: flex-start; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(10) { order: 9; margin: 6px 10px 0 0; align-self: flex-start; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(11) { order: 10; margin: 6px 0 0 auto; font-size: 20px; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(17) { order: 11; margin: 6px 0 0 14px; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:nth-child(18) { display: none; }   /* caixa de seleção: some (continua na página) */
  /* Sem uso no celular: Cod, N.Op., Transportador, Ex, NF, Obs. */
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr:not([style]) > td:is(:nth-child(3), :nth-child(8), :nth-child(12), :nth-child(13), :nth-child(14), :nth-child(16)) { display: none; }
  html.em-consulta table[id$="_gvwPedidos"] td[data-em-x], html.em-consulta table[id$="_gvwPedidos"] span.checkbox { display: none !important; }   /* colunas sem uso e caixas de seleção (marcadas pelo nome da coluna) */
  /* Rodapé da lista (quantidade, total, Faturar): some, fica só a listagem */
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] { display: none !important; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] { background: #fff; gap: 4px 14px; font-size: 15px; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] > td { display: none; color: var(--texto); font-weight: 700; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] > td:is(:nth-child(4), :nth-child(9), :nth-child(15), :nth-child(17)) { display: block; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] > td:nth-child(9) { margin-left: auto; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] > td:nth-child(9) br, html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[style] > td:nth-child(15) br { display: none; }

  /* ---- Ações em lote (Relatórios, Alterar Status, Faturar...) ---- */
  html.em-consulta [id$="_divOpcaoExpedicao"] > .col-12 { background: #fff; border-radius: 16px; padding: 14px; box-shadow: var(--sombra); }
  html.em-consulta [id$="_divOpcaoExpedicao"] table, html.em-consulta [id$="_divOpcaoExpedicao"] tbody { display: block; width: 100% !important; float: none !important; }
  html.em-consulta [id$="_divOpcaoExpedicao"] tr { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
  html.em-consulta [id$="_divOpcaoExpedicao"] td { display: block; flex: 1 1 100%; padding: 0 !important; }
  html.em-consulta [id$="_divOpcaoExpedicao"] td table, html.em-consulta [id$="_divOpcaoExpedicao"] td table tr { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  html.em-consulta [id$="_divOpcaoExpedicao"] td td { flex: 0 1 auto; }
  html.em-consulta [id$="_divOpcaoExpedicao"] input.btn { width: 100% !important; min-height: 50px; border: 0; border-radius: 12px; background: #eef1f5 !important; color: var(--texto) !important; font-size: 16px; font-weight: 700; }
  html.em-consulta [id$="_divOpcaoExpedicao"] select, html.em-consulta [id$="_divOpcaoExpedicao"] input[type="datetime"], html.em-consulta [id$="_divOpcaoExpedicao"] .RadComboBox {
    width: 100% !important; min-height: 50px; box-sizing: border-box; font-size: 16px; font-weight: 600; background: var(--campo) !important; border: 2px solid transparent; border-radius: 12px; padding: 8px 12px;
  }
  html.em-consulta [id$="_divOpcaoExpedicao"] td:has(> span[data-tooltip]) { display: none; }

  /* Filtros que ficam: Empresa, Período, Cliente, Vendedor, Transportador, Tipo, Situação, Opção, Status (e os de "Mais Opções").
     Somem (continuam na página): Número, Número de Origem, Expedição e Rota. */
  html.em-consulta main .container .form-group.row:has([id$="_txtNumero"]),
  html.em-consulta main .container .form-group.row:has([id$="_txtCodExpedicao"]),
  html.em-consulta main .container [id$="_divRota"],
  html.em-consulta main .container .form-group.row:has([id$="_lnkMaisOpcoesConsulta"]),
  html.em-consulta main .container [id$="_rblTipoPeriodo"],
  html.em-consulta main .container label:has(+ div > [id$="_rblTipo"]),
  html.em-consulta main .container div:has(> [id$="_rblTipo"]) { display: none !important; }   /* Tipo (Todos/Compra/Venda): fica sempre Venda (o padrão) */   /* Emissão / Data Entrega: fica sempre Emissão (o padrão) */
  /* Ações em lote (Relatórios, Alterar Status/Data/Banco, Gerar Expedição...): somem, fica só a listagem de pedidos */
  html.em-consulta [id$="_divOpcaoExpedicao"] { display: none !important; }
  /* Relatório de Itens (e a Ordem do relatório / Analítico) some das ações em lote */
  html.em-consulta [id$="_divOpcaoExpedicao"] tr:has([id$="_btnRelatorioItens"]) { display: none !important; }
  /* Barra "Filtros": os filtros ficam recolhidos; tocar na barra abre/fecha (Pesquisar e Novo ficam sempre à vista) */
  html.em-consulta .em-filtros-barra {
    display: flex; align-items: center; justify-content: space-between; min-height: 44px; margin: 0 0 6px; padding: 0 2px; border-radius: 0;
    background: transparent; color: var(--texto); font-size: 20px; font-weight: 800; cursor: pointer; user-select: none;
  }
  /* Caixa nossa de filtro da lista (digitou, a lista já filtra) */
  html.em-consulta .em-fcons { margin: 0 0 12px; }
  html.em-consulta .em-fcons input { width: 100%; box-sizing: border-box; height: 50px; padding: 0 14px; font-size: 17px; border: 2px solid transparent; border-radius: 12px; background: var(--campo, #f1f4f8); color: var(--texto); }
  html.em-consulta .em-fcons input:focus { background: #fff; border-color: var(--verde, #1f7a3d); outline: 0; }
  html.em-consulta .em-fcons small { display: block; padding: 4px 4px 0; color: var(--suave, #6b7885); font-size: 13px; }
  html.em-consulta table[id$="_gvwPedidos"] > tbody > tr[data-em-filtrado] { display: none !important; }
  html.em-consulta:not(.em-filtros-abertos) [data-em-cfiltro] { display: none !important; }
  html.em-consulta main .container [data-em-ocultar][data-em-ocultar][data-em-ocultar] { display: none !important; }
  html.em-consulta:not(.em-filtros-abertos) main .container [data-em-cfiltro][data-em-cfiltro] { display: none !important; }
  /* Fechado: só o card "Filtros" (e Pesquisar/Novo embaixo, soltos); aberto: o card cresce e mostra as opções */
  html.em-consulta:not(.em-filtros-abertos) main .container .form-group.row:has([id$="_btnPesquisar"]) :is(a, label, select, .RadComboBox, input[type="text"], input.form-control):not([id$="_btnPesquisar"]):not([id$="_btnNovo"]) { display: none !important; }
  html.em-consulta:not(.em-filtros-abertos) main .container .form-group.row:has([id$="_btnPesquisar"]) :is(.d-inline-flex, .d-flex, .flex-gap-center):not(:has([id$="_btnPesquisar"])) { display: none !important; }
  html.em-consulta:not(.em-filtros-abertos) main .container { background: transparent !important; box-shadow: none !important; padding: 0 !important; }
  html.em-consulta:not(.em-filtros-abertos) .em-filtros-barra { background: #fff; border-radius: 16px; padding: 0 16px; min-height: 58px; margin: 0 0 12px; box-shadow: var(--sombra); }
  html.em-consulta:not(.em-filtros-abertos) [id$="_btnNovo"] { background: #fff !important; box-shadow: var(--sombra); }
  html.em-consulta .em-filtros-barra::after { content: "›"; font-size: 26px; line-height: 20px; color: #9aa6b2; }
  html.em-consulta.em-filtros-abertos .em-filtros-barra::after { content: "⌄"; line-height: 14px; }
  html.em-consulta:not(.em-filtros-abertos) main .container .form-group.row:not(:has([id$="_btnPesquisar"])) { display: none !important; }
}
`;

  if (typeof GM_addStyle === 'function') {
    GM_addStyle(CSS);
  } else {
    const s = document.createElement('style');
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  // Página de cadastro de clientes: liga o visual simplificado (as regras ficam em html.em-clientes)
  if (/CD_Clientes\.aspx/i.test(location.pathname)) document.documentElement.classList.add('em-clientes');

  // Consulta de pedidos: liga o visual em cartões (regras em html.em-consulta)
  if (/CL_Pedidos\.aspx/i.test(location.pathname)) document.documentElement.classList.add('em-consulta');

  // Cadastro aberto dentro da janela do pedido (iframe)
  if (window.top !== window.self && /CD_Clientes\.aspx/i.test(location.pathname)) document.documentElement.classList.add('em-embutido');

  // Abre o cadastro de cliente numa janela por cima do pedido (celular); no computador continua abrindo numa guia nova
  function abrirCadastro(url, titulo) {
    if (document.querySelector('.em-modal')) return;
    const ov = document.createElement('div');
    ov.className = 'em-modal';
    ov.innerHTML = '<div class="em-modal-barra"><b></b><span><a class="em-modal-fora" target="_blank" rel="noopener">Abrir em guia</a><button type="button" class="em-modal-fechar">Fechar</button></span></div><iframe class="em-modal-quadro"></iframe>';
    ov.querySelector('b').textContent = titulo || 'Novo cliente';
    ov.querySelector('.em-modal-fora').href = url;
    const fr = ov.querySelector('iframe');
    // Páginas sem o script (consultas, relatórios...): esconde o cabeçalho e o rodapé do sistema dentro da janela
    fr.addEventListener('load', () => {
      try {
        const d = fr.contentDocument;
        if (!d || !d.head || d.getElementById('em-embutido-css')) return;
        const st = d.createElement('style');
        st.id = 'em-embutido-css';
        st.textContent = 'header.header, .page-title-sm, footer, .scroll-container { display: none !important; } main { padding-top: 6px !important; margin-top: 0 !important; } body, main, .animsition { background: #eef1f5 !important; }';
        d.head.appendChild(st);
      } catch (_) { /* outro endereço: deixa como veio */ }
    });
    fr.src = url;
    ov.querySelector('.em-modal-fechar').addEventListener('click', () => { ov.remove(); document.body.classList.remove('em-modal-aberto'); });
    document.body.appendChild(ov);
    document.body.classList.add('em-modal-aberto');
  }

  // Toda página que o sistema abre em guia nova (links com target=_blank e window.open) abre nessa janela, no celular
  const ehPaginaDoSistema = (u) => {
    try { const x = new URL(u, location.href); return x.origin === location.origin && /\.aspx/i.test(x.pathname); } catch (_) { return false; }
  };
  if (window.top === window.self && /CD_Pedidos\.aspx|CL_Pedidos\.aspx/i.test(location.pathname)) {
    const Wo = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const abrirOrig = Wo.open;
    Wo.open = function (url, ...resto) {
      try { window.__emAbriu = String(url).slice(-70); } catch (_) { /* ok */ }
      if (window.matchMedia('(max-width: 820px)').matches && url && ehPaginaDoSistema(url) && !document.querySelector('.em-modal')) {
        abrirCadastro(new URL(url, location.href).href, 'Janela');
        return null;
      }
      return abrirOrig.call(this, url, ...resto);
    };
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || !window.matchMedia('(max-width: 820px)').matches) return;
      const a = e.target.closest && e.target.closest('a[target="_blank"][href]');
      if (!a || a.classList.contains('em-modal-fora') || !ehPaginaDoSistema(a.getAttribute('href'))) return;
      e.preventDefault();
      e.stopPropagation();
      abrirCadastro(a.href, (a.title || a.textContent || '').replace(/\s+/g, ' ').trim() || 'Janela');
    }, true);
  }

  // ---- Botões − e + na quantidade (só cria botões ao lado do campo; não mexe no HTML do sistema) ----
  const AJUSTAR_PARCELAS = false;   // forma "A Prazo"/"Boleto": o tipo de parcelas fica sempre em "Condição Pgto" (sozinho) e some, junto com a Data Inicial; sobra só a lista de Condição
  let ultimaParcela = 0, ultimaDetalhada = 0;
  let pagAnt = null, statusAtivo = false;
  const mq = window.matchMedia('(max-width: 820px)');
  const num = (v) => { const n = parseFloat(String(v || '').trim().replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  const fmt = (n) => n.toFixed(2).replace('.', ',');

  // ---- Desconto por item (campo Desc. % ao lado do valor unitário); o desconto geral do sistema fica como é.
  const arred = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const brl = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const idxDe = (el) => { const m = /_(\d+)$/.exec(el.id); return m ? +m[1] : -1; };
  function lerItens() {
    const out = [], cont = {};
    document.querySelectorAll('[id$="_dgdProdutos"] [id*="_lblValorTotal_"]').forEach((sp) => {
      const tr = sp.closest('tr'), n = idxDe(sp);
      if (!tr || n < 0) return;
      const edU = tr.querySelector('input[id*="_txtValorEditar_"]');
      const edQ = tr.querySelector('input[id*="_txtQuantidadeEditar_"]');
      const lq = tr.querySelector('[id$="_lblQuantidade_' + n + '"]');
      const lv = tr.querySelector('[id$="_lblValor_' + n + '"]');
      const a = tr.querySelector('a[id*="_hylCodProdutos_"]');
      const cod = a ? a.textContent.trim() : String(n);
      cont[cod] = (cont[cod] || 0) + 1;
      out.push({
        n, ed: !!edU, key: cod + '#' + cont[cod],
        q: num(edQ ? edQ.value : lq && lq.textContent),
        unit: num(edU ? edU.value : lv && lv.textContent),
        tot: num(sp.textContent),
      });
    });
    return out;
  }

  const maxDesc = {};   // desconto máximo (%) por produto, aprendido quando o sistema recusa um desconto grande
  let cancelarEdit = false;   // depois de um desconto recusado, o item volta ao valor gravado (descarta a edição) quando o aviso é fechado

  // O sistema recusou o desconto (aviso "Liberação"): guarda o limite do produto
  function erroDeDesconto() {
    // Busca só nos textos da página pelo próprio navegador (rápido, sem varrer elemento por elemento) e confere se o aviso está visível
    let el = null;
    try {
      const r = document.evaluate("//text()[contains(., 'Desconto no item maior que o permitido')]", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
      for (let i = 0; i < r.snapshotLength && !el; i++) {
        const p = r.snapshotItem(i).parentElement;
        if (p && p.getClientRects().length > 0) el = p;
      }
    } catch (_) { /* sem busca: deixa passar */ }
    if (!el) return null;
    const t = el.textContent.replace(/\s+/g, ' ');
    const p = /Produto\s+(\d+)/i.exec(t), m = /M[aá]ximo\s*\(%\)\s*:\s*([\d.,]+)/i.exec(t);
    if (p && m) maxDesc[p[1]] = m[1].includes(',') ? num(m[1]) : parseFloat(m[1]);
    return { prod: p && p[1] };
  }

  // Desconto de cada item = a coluna "Var" do próprio sistema (variação contra a tabela de preço, em %; negativo = desconto).
  // Sem memória nem conta própria: o que aparece é o que o Elevor calculou.
  const varDe = (tr, n) => { const e = tr.querySelector('[id$="_lblVariacaoValorVendaTabela_' + n + '"]'); return e ? num(e.textContent) : 0; };
  const textoVar = (v) => (Math.abs(v) < 0.005 ? '' : (v < 0 ? 'desc. ' : 'acréscimo ') + fmt(Math.abs(v)).replace('.', ',') + '%');

  // Etiqueta com o desconto em cada item e, se o sistema recusar um desconto grande, descarta a edição quando o aviso fechar (o item volta ao valor gravado)
  function acompanharItens() {
    if (!document.querySelector('[id$="_dgdProdutos"]')) return;
    document.querySelectorAll('[id$="_dgdProdutos"] [id*="_lblValorTotal_"]').forEach((sp) => {
      const tr = sp.closest('tr'), n = idxDe(sp);
      const td9 = tr && tr.children[8];
      if (!td9) return;
      const t = textoVar(varDe(tr, n));
      if ((td9.getAttribute('data-em-dp') || '') !== t) { if (t) td9.setAttribute('data-em-dp', t); else td9.removeAttribute('data-em-dp'); }
    });
  }

  // Código do produto: texto pequeno em cima da caixa do nome (só quando há produto escolhido)
  function codigoDoProduto() {
    const ci = document.querySelector('input[id$="AppContentPlaceHolder_txtCodProdutos"]');
    const td = document.querySelector('#Table9 > tbody > tr:nth-child(2) > td:nth-child(3)');
    if (!ci || !td) return;
    let sp = td.querySelector(':scope > .em-cod-prod');
    if (!sp) { sp = document.createElement('div'); sp.className = 'em-cod-prod'; const rc = td.querySelector('.RadComboBox'); if (rc) rc.insertAdjacentElement('beforebegin', sp); else td.prepend(sp); }
    const nome = td.querySelector('.RadComboBox input.rcbInput');
    const t = ci.value.trim() && nome && nome.value.trim() ? 'Cód. ' + ci.value.trim() : '';
    if (sp.textContent !== t) sp.textContent = t;
  }

  // Painéis que abrem (Pagamento, Frete, Arquivos): a altura cresce aos poucos em vez de aparecer de uma vez
  function animaPaineis() {
    document.querySelectorAll('.PainelMaisOpcoes:not([data-em-anim])').forEach((p) => {
      p.setAttribute('data-em-anim', '1');
      let vis = getComputedStyle(p).display !== 'none';
      new MutationObserver(() => {
        const agora = getComputedStyle(p).display !== 'none';
        if (agora && !vis && mq.matches) {
          const h = p.scrollHeight;
          if (h > 0) {
            p.style.overflow = 'hidden'; p.style.height = '0px'; p.style.opacity = '0';
            p.style.transition = 'height .16s ease-out, opacity .14s ease-out';
            requestAnimationFrame(() => { p.style.height = h + 'px'; p.style.opacity = '1'; });
            setTimeout(() => { p.style.height = ''; p.style.overflow = ''; p.style.transition = ''; p.style.opacity = ''; }, 200);
          }
        }
        vis = agora;
      }).observe(p, { attributes: true, attributeFilter: ['style'] });
    });
  }

  // Desconto e acréscimo gerais: o valor unitário e o total de cada item aparecem riscados, com o novo valor ao lado (proporcional). Só visual.
  function descontoVisual() {
    const lerCampo = (suf) => { const e = document.querySelector('input[id$="' + suf + '"]'); return e ? num(e.value) : 0; };
    const spans = Array.from(document.querySelectorAll('[id$="_dgdProdutos"] span[id*="_lblValorTotal_"]')).filter((sp) => !sp.closest('tr.DataGridHeader'));
    const total = spans.reduce((a, sp) => a + num(sp.textContent), 0);
    const desc = lerCampo('_txtDescontos') + total * lerCampo('_txtDescontoPercentual') / 100;
    const f = total > 0 ? (total - desc + lerCampo('_txtAcrescimos')) / total : 1;
    const ativo = total > 0 && f > 0 && Math.abs(f - 1) > 1e-6;
    const poe = (orig, valor, aplica) => {
      if (!orig || !orig.parentElement) return;
      const td = orig.parentElement;
      let nv = td.querySelector(':scope > .em-novo');
      if (!aplica) { if (nv) nv.remove(); orig.removeAttribute('data-em-risca'); return; }
      const t = 'R$ ' + brl(arred(valor));
      if (!nv) { nv = document.createElement('span'); nv.className = 'em-novo'; orig.insertAdjacentElement('afterend', nv); }
      if (nv.textContent !== t) nv.textContent = t;
      if (!orig.hasAttribute('data-em-risca')) orig.setAttribute('data-em-risca', '1');
    };
    spans.forEach((sp) => {
      const tr = sp.closest('tr'), n = idxDe(sp);
      const emEdicao = !!tr.querySelector('input[type="text"]');
      poe(tr.querySelector('[id$="_lblValor_' + n + '"]'), num((tr.querySelector('[id$="_lblValor_' + n + '"]') || {}).textContent) * f, ativo && !emEdicao);
      poe(sp, num(sp.textContent) * f, ativo && !emEdicao);
    });
  }

  // Botão "Calcular frete" ao lado do Peso Bruto total: frete = peso × 0,6 (sobrescreve o que estiver no campo Valor Frete)
  function botaoFrete() {
    document.querySelectorAll('[id$="_dgdProdutos"] > tbody > tr.DataGridFooter > td:nth-child(2)').forEach((td) => {
      if (td.querySelector('.em-frete-btn') || !/Peso Bruto/i.test(td.textContent)) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'em-frete-btn'; b.textContent = 'Calcular frete';
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const aviso = (msg, ruim) => {
          const d = document.createElement('div');
          d.textContent = msg;
          d.style.cssText = 'position:fixed;left:12px;right:12px;top:16px;z-index:4000001;color:#fff;padding:12px 14px;border-radius:12px;font:600 15px sans-serif;text-align:center;background:' + (ruim ? '#b3261e' : '#1f7a3d');
          document.body.appendChild(d);
          setTimeout(() => d.remove(), 3500);
        };
        const m = /Peso Bruto:\s*([\d.,]+)/i.exec(td.textContent);
        const campo = document.querySelector('input[id$="_txtValorFrete"]');
        if (!m) { aviso('Peso não encontrado: "' + td.textContent.replace(/\s+/g, ' ').trim().slice(0, 50) + '"', true); return; }
        if (!campo) { aviso('Campo Valor Frete não encontrado', true); return; }
        const novo = brl(arred(num(m[1]) * 0.6));
        try { campo.focus({ preventScroll: true }); } catch (_) { /* ok */ }
        const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        set.call(campo, novo);
        ['input', 'keyup', 'change'].forEach((ev) => campo.dispatchEvent(new Event(ev, { bubbles: true })));
        try { campo.blur(); } catch (_) { /* ok */ }
        aviso('Frete: ' + novo + ' (peso ' + m[1] + ' × 0,6)', false);
        setTimeout(() => { const c2 = document.querySelector('input[id$="_txtValorFrete"]'); if (c2 && c2.value !== novo) aviso('O sistema trocou o frete para ' + c2.value, true); }, 1800);
      });
      td.appendChild(b);
    });
  }

  // Gravar só libera com cliente E natureza de operação informados (só no Novo Pedido)
  function liberaGravar() {
    // "Tem cliente" = a carinha do sistema está aparecendo (ele só a mostra com cliente); sem ela, usa o código
    try {
      const sit = document.querySelector('[id$="_lblSituacaoCliente"]');
      let tem;
      if (sit) { const r = sit.getBoundingClientRect(), cs = getComputedStyle(sit); tem = r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; }
      else { const c0 = document.querySelector('input[id$="_txtCodClientes"]'); tem = !!(c0 && c0.value.trim() && c0.value.trim() !== '0'); }
      if (document.documentElement.hasAttribute('data-em-cli') !== tem) document.documentElement.toggleAttribute('data-em-cli', tem);
    } catch (_) { /* opcional */ }
    if (!/CD_Pedidos.aspx/i.test(location.pathname)) return;
    const btn = document.querySelector('.tableERP input[id$="_btnGravar"]');
    const cli = document.querySelector('input[id$="_txtCodClientes"]');
    if (!btn || !cli) return;
    let nat = '';
    const sel = document.querySelector('select.em-nat-sel');
    if (sel) nat = String(sel.value || '').trim();
    else {
      const c = combo('_drlCodNaturezaOperacao');
      if (c) nat = String(c.get_value() || '').trim();
      else { const ri = document.querySelector('[id$="_drlCodNaturezaOperacao"] input.rcbInput, input[id$="_drlCodNaturezaOperacao_Input"]'); if (ri) nat = ri.value.trim(); else return; }
    }
    const codCli = cli.value.trim();
    const falta = [];
    if (!codCli || codCli === '0') falta.push('cliente');
    if (!nat || nat === '0' || nat === '-1') falta.push('natureza de operação');
    if (falta.length) { btn.setAttribute('data-em-bloq', falta.join(' e ')); } else { btn.removeAttribute('data-em-bloq'); }
  }

  // Busca de cliente enquanto digita: roda a pesquisa da janela da lupa em segundo plano (a janela fica fechada) e mostra as linhas do resultado
  // como cartões no card do cliente (nome, código, CNPJ, cidade, telefone...). Tocar no cartão = tocar na linha da janela (o sistema seleciona).
  const BUSCA_AO_DIGITAR = false;   // desligada: a pesquisa em segundo plano (com a janela fechada) deu falha na aplicação
  let reqCli = 0, aguardaCli = null;
  function renderClientes() {
    const ctx = aguardaCli; aguardaCli = null;
    if (!ctx || ctx.meu !== reqCli) return;
    const { lista, box } = ctx;
    const m = document.querySelector('[id$="_modalClientes_pnlClientesModal"]');
    const linhas = m ? Array.from(m.querySelectorAll('tr.rgRow, tr.rgAltRow')).slice(0, 25) : [];
    lista.replaceChildren();
    if (!linhas.length && ctx.proximo) { lista.innerHTML = '<div class="em-busca-msg">Buscando...</div>'; ctx.proximo(); return; }
    if (!linhas.length) { lista.innerHTML = '<div class="em-busca-msg">Nenhum cliente encontrado</div>'; return; }
    linhas.forEach((tr) => {
      const cel = Array.from(tr.children).filter((td) => td.tagName === 'TD' && !td.classList.contains('rgExpandCol') && !td.classList.contains('rgGroupCol')).map((td) => td.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
      if (!cel.length) return;
      // a janela tem: código, nome, depois fantasia/CNPJ/cidade/telefone. O nome (a coluna mais comprida das duas primeiras) fica em destaque
      const iNome = cel.length > 1 && cel[1].length >= cel[0].length ? 1 : 0;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'em-busca-item';
      const nome = document.createElement('span'); nome.className = 'em-busca-nome'; nome.textContent = cel[iNome];
      b.appendChild(nome);
      const resto = cel.filter((_, i) => i !== iNome).join('   ');
      if (resto) { const r = document.createElement('span'); r.className = 'em-busca-resto'; r.textContent = resto; b.appendChild(r); }
      b.addEventListener('click', (e) => {
        e.preventDefault();
        lista.replaceChildren();
        const inp = box.querySelector('input'); if (inp) inp.value = '';
        tr.click();
      });
      lista.appendChild(b);
    });
  }
  function filtraClientes(texto, box) {
    let lista = box.parentElement.querySelector(':scope > .em-busca-lista');
    if (!lista) { lista = document.createElement('div'); lista.className = 'em-busca-lista'; box.insertAdjacentElement('afterend', lista); }
    const meu = ++reqCli;
    if (texto.length < 2) { aguardaCli = null; lista.replaceChildren(); return; }
    const m = document.querySelector('[id$="_modalClientes_pnlClientesModal"]');
    const cx = m && m.querySelector('[id$="_modalClientes_txtPesquisaModalClientes"]');
    const bt = m && m.querySelector('[id$="_modalClientes_btnPesquisar"]');
    if (!cx || !bt) { lista.innerHTML = '<div class="em-busca-msg">Use o botão Ver mais</div>'; return; }
    lista.innerHTML = '<div class="em-busca-msg">Buscando...</div>';
    if (!window.__emPrmCli) {
      window.__emPrmCli = true;
      try { W.Sys.WebForms.PageRequestManager.getInstance().add_endRequest(() => { if (aguardaCli) setTimeout(renderClientes, 60); }); } catch (_) { /* sem gancho: usa o prazo abaixo */ }
    }
    // "Pesquisar por" da janela: letras = por nome; só números = CPF/CNPJ e, se não achar, telefone
    const soNumeros = /^[0-9.(\-\/) +]+$/.test(texto) && /[0-9]/.test(texto);
    const modos = soNumeros ? [/cpf|cnpj/i, /telefone|fone|celular/i] : [/^\s*(nome|raz)/i];
    const trocaModo = (re) => {
      const sel = Array.from(m.querySelectorAll('select')).find((x) => !x.hasAttribute('data-em-regsel') && !x.closest('.em-reg-esp'));
      const op = sel && Array.from(sel.options).find((o) => re.test(o.text));
      if (op) sel.value = op.value;   // sem avisar o sistema: ele lê o valor quando a pesquisa é enviada
    };
    const dispara = (tentativa, idx) => {
      if (meu !== reqCli) return;
      let ocupado = false;
      try { ocupado = W.Sys.WebForms.PageRequestManager.getInstance().get_isInAsyncPostBack(); } catch (_) { /* ok */ }
      if (ocupado && tentativa < 20) { setTimeout(() => dispara(tentativa + 1, idx), 200); return; }
      trocaModo(modos[idx]);
      cx.value = texto;
      cx.dispatchEvent(new Event('input', { bubbles: true }));
      aguardaCli = { meu, lista, box, proximo: idx + 1 < modos.length ? () => dispara(0, idx + 1) : null };
      bt.click();
      // plano B: se o sistema não avisar o fim, mostra o que houver depois de 6 segundos
      setTimeout(() => { if (aguardaCli && aguardaCli.meu === meu) renderClientes(); }, 6000);
    };
    dispara(0, 0);
  }

  // Bloco "Tabelas" (nosso), logo abaixo de Arquivos: um botão por link; ao tocar abre o compartilhar do celular com o link.
  // Troque/adicione links aqui: { nome: 'texto do botão', url: 'https://...' }
  const TABELAS = [
    { nome: 'Catálogo', url: 'https://www.cearasementes.com.br/pagina/catalogo.html' },
    { nome: 'Revenda', url: 'https://www.cearasementes.com.br/pagina/revenda.html' },
    { nome: 'Revenda PI', url: 'https://www.cearasementes.com.br/pagina/revenda_pi.html' },
    { nome: 'Revenda 2', url: 'https://www.cearasementes.com.br/pagina/revenda2.html' },
  ];
  function compartilharLink(nome, url) {
    const txt = nome + ': ' + url;
    try { if (window.ElevorApp && window.ElevorApp.compartilhar) { window.ElevorApp.compartilhar(txt); return; } } catch (_) { /* tenta o próximo */ }
    try { if (navigator.share) { navigator.share({ title: nome, text: txt }).catch(() => {}); return; } } catch (_) { /* tenta o próximo */ }
    window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
  }
  function blocoTabelas() {
    if (!TABELAS.length) return;
    if (document.querySelector('.em-tabelas')) return;
    const arq = document.querySelector('a[id$="_lnkArquivos"]');
    const tr = arq && arq.closest('tr');
    if (!tr) return;
    const nova = document.createElement('tr');
    nova.innerHTML = '<td align="left" colspan="4"><div class="em-tabelas"><div class="em-tab-tit">Tabelas</div><div class="em-tab-lista"></div></div></td>';
    const box = nova.querySelector('.em-tabelas'), lista = nova.querySelector('.em-tab-lista');
    nova.querySelector('.em-tab-tit').addEventListener('click', () => box.toggleAttribute('data-aberto'));
    TABELAS.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'em-tab-btn'; b.textContent = t.nome;
      b.addEventListener('click', (e) => { e.preventDefault(); compartilharLink(t.nome, t.url); });
      lista.appendChild(b);
    });
    tr.insertAdjacentElement('afterend', nova);
  }

  // Pesquisa de clientes: "Registros" ao lado do Pesquisar e lista já ordenada pelo código (1 primeiro)
  let ordenouClientes = false, pesquisouClientes = false, buscaCliente = null;   // buscaCliente: { t: texto digitado no card, ate: prazo }
  function janelaClientes() {
    const m = document.querySelector('[id$="_modalClientes_pnlClientesModal"]');
    if (!m || !m.getClientRects().length) { ordenouClientes = false; pesquisouClientes = false; return; }
    const botao = m.querySelector('[id$="_modalClientes_btnPesquisar"]');
    // Ao abrir a janela, já pesquisa (como se tocasse em Pesquisar): a lista aparece sem precisar de outro toque. Só uma vez por abertura.
    const busca = buscaCliente && Date.now() < buscaCliente.ate ? buscaCliente : null;
    if (!pesquisouClientes && botao && (busca || !m.querySelector('.rgRow, .rgAltRow'))) {
      pesquisouClientes = true;
      buscaCliente = null;
      setTimeout(() => {
        const cx = m.querySelector('[id$="_modalClientes_txtPesquisaModalClientes"]');
        if (busca && cx) { cx.value = busca.t; cx.dispatchEvent(new Event('input', { bubbles: true })); cx.dispatchEvent(new Event('change', { bubbles: true })); }
        const b2 = m.querySelector('[id$="_modalClientes_btnPesquisar"]') || botao;
        b2.click();
      }, 150);
    }
    const corpo = m.querySelector('.modal-body');
    if (botao && botao.parentElement && !botao.parentElement.hasAttribute('data-em-linha')) botao.parentElement.setAttribute('data-em-linha', '1');
    // "Pesquisar por" (a escolha não é usada) e o rótulo "Pesquisa:" saem; a caixa ganha um texto de ajuda
    const cxp = m.querySelector('[id$="_modalClientes_txtPesquisaModalClientes"]');
    if (cxp && corpo) {
      if (cxp.placeholder !== 'Nome, CNPJ ou telefone') cxp.placeholder = 'Nome, CNPJ ou telefone';
      Array.from(corpo.querySelectorAll('label, span, div, td, b, strong, p')).forEach((el) => {
        if (el.children.length || el.hasAttribute('data-em-ocultar') || el.closest('[data-em-ocultar]')) return;
        const t = el.textContent.replace(/\s+/g, ' ').trim();
        if (/^pesquisar por:?$/i.test(t)) {
          let e = el;
          while (e.parentElement && e.parentElement !== corpo && !e.parentElement.contains(cxp)) e = e.parentElement;
          if (e !== corpo && !e.contains(cxp)) e.setAttribute('data-em-ocultar', '1');
        } else if (/^pesquisa:?$/i.test(t)) {
          el.setAttribute('data-em-ocultar', '1');
        }
      });
    }
    // 1) Registros
    let reg = m.querySelector('[data-em-reg]');
    if (!reg) {
      // acha o texto "Registros" e a PRIMEIRA caixa de escolha que vem depois dele (não a de "Pesquisar por")
      let no = null;
      try { no = document.evaluate(".//text()[contains(., 'Registros')]", m, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue; } catch (_) { /* sem busca */ }
      if (no) {
        const sel = Array.from(m.querySelectorAll('select')).find((x) => no.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (sel) {
          sel.setAttribute('data-em-regsel', '1');
          let e = sel;
          while (e.parentElement && e.parentElement !== corpo && (!e.contains(no) || e === sel)) {
            const p = e.parentElement;
            const outros = Array.from(p.querySelectorAll('select, input:not([type="hidden"]), button, a, .RadComboBox')).filter((x) => x !== sel && !sel.contains(x));
            if (outros.length) break;
            e = p;
          }
          if (e !== sel && e.contains(no)) { e.setAttribute('data-em-reg', '1'); reg = e; }
        }
      }
    }
    if (reg && botao) {
      const orig = m.querySelector('select[data-em-regsel]');
      const cont = botao.parentElement;
      if (orig && cont) {
        let esp = cont.querySelector(':scope > .em-reg-esp');
        const chave = Array.from(orig.options).map((o) => o.value + '|' + o.text).join(',');
        if (esp && esp.dataset.chave !== chave) { esp.remove(); esp = null; }
        if (!esp) {
          esp = document.createElement('div');
          esp.className = 'em-reg-esp';
          esp.dataset.chave = chave;
          esp.innerHTML = '<span>Registros:</span><select></select>';
          const ns = esp.querySelector('select');
          Array.from(orig.options).forEach((o) => { const x = document.createElement('option'); x.value = o.value; x.textContent = o.text; ns.appendChild(x); });
          ns.addEventListener('change', () => {
            const o2 = m.querySelector('select[data-em-regsel]');
            if (o2) { o2.value = ns.value; o2.dispatchEvent(new Event('change', { bubbles: true })); }
          });
          botao.insertAdjacentElement('afterend', esp);
        }
        const ns = esp.querySelector('select');
        if (ns.value !== orig.value) ns.value = orig.value;
      } else if (reg) { reg.removeAttribute('data-em-reg'); }
    }
    // Páginas (1 2 3 ...) embaixo da lista
    const pag = m.querySelector('.rgPager');
    const tab = m.querySelector('.rgMasterTable');
    if (pag && tab && pag.tagName !== 'TR' && !tab.contains(pag) && !pag.contains(tab) && (pag.compareDocumentPosition(tab) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      (tab.closest('.rgDataDiv') || tab).insertAdjacentElement('afterend', pag);
    }
  }

  // Consulta de pedidos: filtra, na própria tela, os pedidos que já estão na lista (esconde os que não combinam com o texto)
  function filtraLista() {
    const inp = document.querySelector('.em-fcons input');
    if (!inp) return;
    const norm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const termos = norm(inp.value).split(/\s+/).filter(Boolean);
    const linhas = Array.from(document.querySelectorAll('table[id$="_gvwPedidos"] > tbody > tr:not([style])')).filter((tr) => tr.querySelector('td'));
    let vis = 0;
    linhas.forEach((tr) => {
      const txt = tr.dataset.emTxt || (tr.dataset.emTxt = norm(tr.textContent));
      const ok = termos.every((t) => txt.includes(t));
      if (ok) vis++;
      if (tr.hasAttribute('data-em-filtrado') === ok) tr.toggleAttribute('data-em-filtrado', !ok);
    });
    const sm = document.querySelector('.em-fcons small');
    const msg = termos.length ? (vis + ' de ' + linhas.length + ' pedidos') : '';
    if (sm && sm.textContent !== msg) sm.textContent = msg;
  }

  function enhance() {
    if (!mq.matches) return;
    animaPaineis();
    janelaClientes();
    blocoTabelas();
    liberaGravar();
    botaoFrete();
    descontoVisual();
    codigoDoProduto();
    acompanharItens();
    document.querySelectorAll('[id$="_dgdProdutos"] input[type="text"][id*="uantidade"]').forEach((inp) => {
      if (inp.dataset.emStep) return;
      inp.dataset.emStep = '1';
      let timer = null;
      const mk = (txt, delta) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'em-step';
        b.textContent = txt;
        b.addEventListener('click', (e) => {
          e.preventDefault();
          inp.value = fmt(Math.max(0, num(inp.value) + delta));
          clearTimeout(timer);   // avisa o sistema só depois de parar de clicar
          timer = setTimeout(() => {
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
          }, 700);
        });
        return b;
      };
      inp.insertAdjacentElement('beforebegin', mk('−', -1));
      inp.insertAdjacentElement('afterend', mk('+', 1));
    });

    // Bloqueio: o valor unitário não pode ficar acima do preço de tabela (sem "desconto negativo").
    // Preço de tabela deduzido do que o sistema mostra: valor gravado e Var (%). Ex.: 63,00 com Var -3,08 => tabela 65,00
    document.querySelectorAll('[id$="_dgdProdutos"] > tbody > tr > td:nth-child(9) input[type="text"]:not([data-em-tab])').forEach((vi) => {
      if (vi.closest('tr').classList.contains('DataGridHeader')) return;
      const salvo = num(vi.value), v0 = varDe(vi.closest('tr'), idxDe(vi));
      vi.dataset.emTab = salvo > 0 && 1 + v0 / 100 > 0.01 ? String(arred(salvo / (1 + v0 / 100))) : '0';
      vi.dataset.emSalvo = vi.value;
    });
    // Forma de pagamento: o visual só trabalha com a "Detalhada" (com Adicionar e lista de formas). A escolha Simples/Detalhada fica escondida,
    // então garante que a Detalhada esteja marcada (no app novo ela pode vir como Simples, sem as formas e sem o botão Adicionar).
    document.querySelectorAll('[id$="_rblTipoFormaPagamento"]').forEach((g) => {
      const det = Array.from(g.querySelectorAll('input[type="radio"]')).find((i) => {
        const lb = g.querySelector('label[for="' + i.id + '"]');
        return lb && /detalhad/i.test(lb.textContent);
      });
      if (det && !det.checked && Date.now() - ultimaDetalhada > 6000) { ultimaDetalhada = Date.now(); det.click(); }
    });

    // Consulta de produtos: rotula as células com o nome da coluna e marca as que têm conteúdo (para o visual em cartões)
    document.querySelectorAll('[id$="_pnlConsultaProdutos"] table.datagrid').forEach((t) => {
      const rot = Array.from(t.querySelectorAll('thead th')).map((th) => th.textContent.trim());
      if (!rot.length) return;
      t.querySelectorAll(':scope > tbody > tr').forEach((tr) => {
        Array.from(tr.children).forEach((td, i) => {
          if (td.tagName !== 'TD' || td.hasAttribute('colspan')) return;
          const r = rot[i] || '';
          if (td.getAttribute('data-em-l') !== r) td.setAttribute('data-em-l', r);
          td.toggleAttribute('data-em-v', !!(td.textContent.trim() || td.querySelector('a, img, input, i')));
          td.toggleAttribute('data-em-titulo', /^descri/i.test(r));
        });
        if (tr.querySelector(':scope > td[colspan]')) tr.querySelector(':scope > td[colspan]').setAttribute('data-em-v', '');
      });
    });
    // Consulta de pedidos: marca pelo NOME da coluna as que não servem no celular (Cod, N.Op., Transportador, Ex, NF, Obs. e a caixa de seleção)
    document.querySelectorAll('table[id$="_gvwPedidos"]').forEach((t) => {
      const ths = Array.from(t.querySelectorAll(':scope > thead > tr:first-child > th'));
      if (!ths.length) return;
      const sem = ths.map((th) => th.querySelector('input[type="checkbox"]') ? true : /^(Cod|N\.?\s?Op\.?|Transportador|Ex|NF|Obs\.?\s?Adi\.?)$/i.test(th.textContent.replace(/\s+/g, ' ').trim()));
      t.querySelectorAll(':scope > tbody > tr').forEach((tr) => {
        Array.from(tr.children).forEach((td, i) => { if (td.tagName === 'TD') td.toggleAttribute('data-em-x', !!sem[i]); });
      });
    });
    // Consulta de pedidos: barra "Filtros" no topo do cartão de filtros (abre/fecha os campos)
    if (document.documentElement.classList.contains('em-consulta')) {
      const cont = document.querySelector('main .container');
      if (cont && !cont.querySelector(':scope > .em-filtros-barra')) {
        const bar = document.createElement('div');
        bar.className = 'em-filtros-barra';
        bar.textContent = 'Filtros';
        cont.insertAdjacentElement('afterbegin', bar);
      }
      // Linha "Cliente": fica só a lupa (abre a pesquisa); os outros botões e a caixa do nome saem (continuam na página, só escondidos)
      if (cont) {
        Array.from(cont.querySelectorAll('label.col-form-label')).forEach((lb) => {
          if (!/^cliente:?$/i.test(lb.textContent.replace(/\s+/g, ' ').trim())) return;
          const row = lb.closest('.form-group.row');
          if (!row) return;
          const itens = Array.from(row.querySelectorAll('a, button, .RadComboBox')).filter((e) => !e.closest('.RadComboBox') || e.classList.contains('RadComboBox'));
          const temIcone = (e) => !!e.querySelector('i[class*="search" i], i[class*="magnif" i]');
          const porIcone = itens.some(temIcone);
          const ehLupa = (e) => porIcone ? temIcone(e) : /lnkClientes$/i.test(e.id || '');
          if (!itens.some(ehLupa)) return;   // não achou a lupa: não esconde nada
          itens.forEach((e) => { if (!ehLupa(e) && !e.hasAttribute('data-em-ocultar')) e.setAttribute('data-em-ocultar', '1'); });
          // Como os outros filtros: com "Filtros" fechado, o rótulo e a lupa ficam escondidos
          const lupa = itens.find(ehLupa);
          const temPesq = (x) => !!x.querySelector('[id$="_btnPesquisar"]');
          if (!temPesq(row)) row.setAttribute('data-em-cfiltro', '1');
          else {
            lb.setAttribute('data-em-cfiltro', '1');
            let topo = lupa;
            while (topo.parentElement && topo.parentElement !== row && !temPesq(topo.parentElement)) topo = topo.parentElement;
            if (!temPesq(topo)) topo.setAttribute('data-em-cfiltro', '1');
          }
        });
      }
    }
    // Tabela de preço: vem do cadastro do cliente e não é escolhida na mão (só para o cliente 1, Consumidor).
    // Sem tabela (cliente sem tabela cadastrada, ou ainda sem cliente), os campos de produto ficam bloqueados e aparece um aviso.
    const selTab = document.querySelector('select[id$="_drlCodProdutosPrecos"]');
    if (selTab) {
      const cliP = document.querySelector('[id$="_txtCodClientes"]');
      const cli = cliP ? cliP.value.trim() : '';
      const consumidor = cli === '1';
      const temTab = selTab.selectedIndex >= 0 && selTab.value !== '' && selTab.value !== '0';
      selTab.toggleAttribute('data-em-lock', !consumidor);
      selTab.tabIndex = consumidor ? 0 : -1;
      const cx = document.getElementById('Table6');
      if (cx) {
        cx.toggleAttribute('data-em-sem-tabela', !temTab);
        cx.querySelectorAll('#Table9 > tbody > tr:nth-child(2) > td').forEach((td, i) => {
          if (i !== 4) td.toggleAttribute('inert', !temTab);   // tudo, menos o campo da Tabela
        });
        let av = cx.querySelector(':scope .em-aviso');
        if (!av) {
          av = document.createElement('div');
          av.className = 'em-aviso';
          const t9 = document.getElementById('Table9');
          if (t9) t9.insertAdjacentElement('beforebegin', av);
        }
        const msg = !cli ? 'Escolha o cliente primeiro.'
          : consumidor ? 'Escolha a tabela de preço para liberar os produtos.'
          : 'Este cliente não tem tabela de preço. Coloque uma tabela no cadastro dele (aba Dados adicionais) para liberar os produtos.';
        if (av.textContent !== msg) av.textContent = msg;
        av.hidden = temTab;
      }
    }
    // Cadastro de clientes: marca os painéis das abas que ficam (o visual simplificado vale para eles)
    if (document.documentElement.classList.contains('em-clientes')) {
      document.querySelectorAll('[id$="_pnlPrincipal"], [id*="_uppAba"]:not([id$="_uppAbaPrincipal"])').forEach((p) => p.classList.add('em-aba'));
      // Dados adicionais: só o campo "Tabela de Preço" (e o título Configurações Comerciais); o resto fica escondido
      const dadosAd = document.querySelector('[id$="_uppAbaDadosAdicionais"]');
      if (dadosAd) {
        const pares = Array.from(dadosAd.querySelectorAll('label, span.col-form-label')).filter((l) => /^Tabela de Pre[cç]o:?$/i.test(l.textContent.trim())).map((l) => ({ l, row: l.closest('.form-group.row') })).filter((p) => p.row);
        const alvos = pares.map((p) => p.row);
        if (alvos.length) {
          dadosAd.querySelectorAll('.form-group.row').forEach((r) => {
            const mantem = alvos.some((a) => a === r || a.contains(r) || r.contains(a));
            r.toggleAttribute('data-em-hide', !mantem);
          });
          // Na linha da Tabela de Preço pode haver outros campos lado a lado (ex.: Tabela de Preço Mínimo): fica só o campo Tabela de Preço
          pares.forEach(({ l, row }) => {
            let c = l;
            while (c.parentElement && c.parentElement !== row) c = c.parentElement;
            const manter = new Set([c]);
            if (!c.querySelector('select, input')) { const n = c.nextElementSibling; if (n) manter.add(n); }   // rótulo e campo em colunas separadas
            Array.from(row.children).forEach((f) => f.toggleAttribute('data-em-hide', !manter.has(f)));
          });
          dadosAd.querySelectorAll('legend').forEach((l) => l.toggleAttribute('data-em-hide', !/Configura..es Comerciais/i.test(l.textContent)));
        }
      }
    }
    // Cliente: ícone de novo cadastro (abre a tela de cadastro numa guia nova, para não perder o pedido em andamento)
    // Os ícones C e Novo cliente só existem na tela de Novo Pedido (na Consulta de Pedidos ficam só os ícones do sistema)
    const lupaCli = /CD_Pedidos.aspx/i.test(location.pathname) ? document.querySelector('[id$="_lnkClientes"]') : null;
    if (lupaCli && lupaCli.parentElement && !lupaCli.parentElement.querySelector(':scope > .em-novo-cli')) {
      const a = document.createElement('a');
      a.className = 'btn btn-secondary em-novo-cli';
      a.href = 'CD_Clientes.aspx';
      a.target = '_blank';
      a.rel = 'noopener';
      a.title = 'Novo cliente';
      a.innerHTML = '<i class="fa-regular fa-user-plus"></i>';
      lupaCli.insertAdjacentElement('beforebegin', a);
    }
    // Cliente: caixa "Buscar cliente" no card; ao buscar, abre a janela da lupa já pesquisando o texto (no formato de cartões)
    if (BUSCA_AO_DIGITAR && lupaCli && lupaCli.parentElement && !lupaCli.parentElement.querySelector(':scope > .em-busca-cli')) {
      const box = document.createElement('div');
      box.className = 'em-busca-cli';
      box.innerHTML = '<input type="text" class="em-busca-txt" placeholder="Digite para buscar cliente..." enterkeyhint="search" autocomplete="off">';
      const inp = box.querySelector('input');
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); inp.blur(); } });   // Enter só fecha o teclado
      // Ao digitar: pede ao sistema (a busca padrão por nome) e mostra as opções em cartões embaixo da caixa
      let tmr = null;
      inp.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => filtraClientes(inp.value.trim(), box), 300); });
      lupaCli.parentElement.insertBefore(box, lupaCli.parentElement.firstChild);
    }
    // Cliente: ícone "C" (Consumidor) antes da lupa: coloca o cliente 1
    if (lupaCli && lupaCli.parentElement && !lupaCli.parentElement.querySelector(':scope > .em-consumidor')) {
      const c = document.createElement('a');
      c.className = 'btn btn-secondary em-consumidor';
      c.href = '#';
      c.title = 'Consumidor';
      c.textContent = 'Consumidor';
      c.addEventListener('click', (e) => {
        e.preventDefault();
        const cc = document.querySelector('[id$="_txtCodClientes"]');
        if (cc && cc.value.trim() !== '1') { cc.value = '1'; cc.dispatchEvent(new Event('input', { bubbles: true })); cc.dispatchEvent(new Event('change', { bubbles: true })); }
      });
      lupaCli.insertAdjacentElement('beforebegin', c);
    }
    // Cliente: mostra o código em texto pequeno embaixo do nome (a caixa do código fica escondida, mas continua valendo)
    const codCli = document.querySelector('[id$="_txtCodClientes"]');
    if (codCli && !codCli.placeholder) codCli.placeholder = 'Código do cliente';
    if (codCli && codCli.parentElement) {
      let sp = codCli.parentElement.querySelector(':scope > .em-cod');
      if (!sp) { sp = document.createElement('span'); sp.className = 'em-cod'; codCli.insertAdjacentElement('afterend', sp); }
      const t = codCli.value.trim() ? 'Código: ' + codCli.value.trim() : '';
      if (sp.textContent !== t) sp.textContent = t;
    }
    // Linhas vazias da tabela principal (sobras de campos escondidos) só ocupam espaço: esconde
    document.querySelectorAll('.tableERP > tbody > tr').forEach((tr) => {
      const vazio = !tr.textContent.trim() && !tr.querySelector('input:not([type="hidden"]), select, textarea, a, img, table, button, iframe');
      tr.toggleAttribute('data-em-hide', vazio);
    });
    // Células vazias dentro dos painéis (Forma, Frete...) só ocupam espaço: esconde (continuam na página)
    // (confere de novo a cada vez: o sistema pode preencher a célula depois, ex.: ao escolher "A Prazo", e ela precisa reaparecer)
    document.querySelectorAll('.PainelMaisOpcoes td').forEach((td) => {
      const vazia = !td.children.length && !td.textContent.trim() && !td.closest('table.dataGrid');
      if (td.hasAttribute('data-em-vazio') !== vazia) td.toggleAttribute('data-em-vazio', vazia);
    });
    // "Dados Cliente" (caixa ao lado de Entregar/Retirar): não é usada, some da tela (continua na página)
    document.querySelectorAll('.PainelMaisOpcoes :is(a, button, span, label, div, td, input[type="button"], input[type="submit"]):not([data-em-dc])').forEach((el) => {
      const txt = (el.tagName === 'INPUT' ? el.value : el.textContent).replace(/\s+/g, ' ').trim();
      if (!/^Dados do? ?Cliente$/i.test(txt)) return;
      el.setAttribute('data-em-dc', '');
      let alvo = el;
      while (alvo.parentElement && !alvo.parentElement.matches('.PainelMaisOpcoes, tr, table, tbody')
        && alvo.parentElement.textContent.replace(/\s+/g, ' ').trim() === txt
        && !alvo.parentElement.querySelector('input:not([type="button"]):not([type="submit"]), select, textarea')) alvo = alvo.parentElement;
      alvo.setAttribute('data-em-hide', '');
    });
    // A Prazo: a lista "Parcelas" fica sempre em "Condição Pgto" (escolhe sozinho, como se você tivesse escolhido) e some da tela.
    document.querySelectorAll('select[id$="_drlParcelasAPrazo"]').forEach((sel) => {
      if (!AJUSTAR_PARCELAS) return;
      if (sel.value === '1') { sel.setAttribute('data-em-hide', ''); return; }
      const agora = Date.now();
      if (agora - ultimaParcela < 5000) return;   // nunca insiste em ciclo
      const op = Array.from(sel.options).find((o) => o.value === '1' && o.text.trim() === 'Condição Pgto');
      if (!op) return;
      ultimaParcela = agora;
      sel.value = '1';
      sel.dispatchEvent(new Event('change', { bubbles: true }));   // o sistema recarrega a área, igual a escolher na mão
    });
    document.querySelectorAll('select').forEach((sel) => {
      if (!AJUSTAR_PARCELAS || sel.dataset.emParc) return;
      const textos = Array.from(sel.options).map((o) => o.text.trim());
      if (!(textos.includes('Condição Pgto') && textos.includes('Intervalo Dias'))) return;
      sel.dataset.emParc = '1';
      // Não esconde nem muda nada na tela: só tira da lista as opções que não são "Condição Pgto".
      Array.from(sel.options).forEach((o) => {
        if (o.text.trim() !== 'Condição Pgto' && !o.selected) o.hidden = true;
      });
    });
  }

  // Marca o título e o painel de cada seção ("Forma de Pagamento", "Frete") quando está aberta, para o visual virar um bloco só
  // Espaço igual (12px) entre os cards Pagamento, Frete, Arquivos e Tabelas: o sistema deixa folgas diferentes embaixo de cada um
  function igualaEspaco() {
    const q = (suf) => document.querySelector('a[id$="' + suf + '"]');
    const tit = document.querySelector('.em-tabelas > .em-tab-tit');
    const lista = [q('_lnkFormasPagamento'), q('_lnkTransportador'), q('_lnkArquivos'), tit];
    for (let i = 1; i < lista.length; i++) {
      const ant = lista[i - 1], cur = lista[i];
      if (!ant || !cur || ant.hasAttribute('data-em-open') || !ant.getClientRects().length || !cur.getClientRects().length) continue;
      const td = cur === tit ? cur.closest('td') : cur.closest('td');
      if (!td) continue;
      const dif = 12 - (cur.getBoundingClientRect().top - ant.getBoundingClientRect().bottom);
      if (Math.abs(dif) < 1) continue;
      const mt = parseFloat(td.dataset.emMt || '0') + dif;
      if (mt > -60 && mt < 60) { td.dataset.emMt = String(mt); td.style.marginTop = mt + 'px'; }
    }
  }

  function syncPanels() {
    document.querySelectorAll('.PainelMaisOpcoes').forEach((p) => {
      const open = getComputedStyle(p).display !== 'none';
      const a = p.parentElement && p.parentElement.querySelector(':scope > a.LinkMaisOpcoes');
      p.toggleAttribute('data-em-open', open);
      if (a) a.toggleAttribute('data-em-open', open);
    });
    try { igualaEspaco(); } catch (_) { /* opcional */ }
  }

  // ---- Regras automáticas da Natureza de Operação ----
  //  Cliente 1 (Consumidor):   natureza 2; a lista fica só com 2 e 23 (Romaneio).
  //  Outro cliente:            natureza 1; a lista fica só com 1 e 23.
  //  Outro cliente + transportadora ou "Retirar no Estabelecimento": natureza 24 (lista só 24; Romaneio escolhido antes continua valendo).
  //  Tirou a transportadora / retirada: volta para a 1.
  // Só age depois que o cliente, a transportadora ou a retirada MUDAM (nunca ao abrir um pedido já pronto).
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const combo = (sufixo) => {
    const el = document.querySelector('[id$="' + sufixo + '"].RadComboBox');
    if (!el || !W.$find) return null;
    try { return W.$find(el.id); } catch (_) { return null; }
  };
  let estadoAnt = null, pendente = false, permNat = null, ultimoAlvo = { v: null, t: 0 };

  function lerEstado() {
    const cli = document.querySelector('[id$="_txtCodClientes"]');
    const tr = combo('_drlCodTransportador');
    const ret = document.querySelector('[id$="_rblTipoEntrega_1"]');
    const v = tr ? String(tr.get_value() || '').trim() : '';
    return { cli: cli ? cli.value.trim() : '', transp: v && v !== '0' ? v : '', retirar: !!(ret && ret.checked) };
  }

  function aplicarLista(nat, perm) {
    const atual = String(nat.get_value() || '');
    permNat = perm;
    if (!nat.__emHook) {
      nat.__emHook = true;
      try { nat.add_dropDownOpening(() => aplicarLista(nat, permNat)); } catch (_) { /* sem gancho: a lista só atualiza no próximo ciclo */ }
    }
    const itens = nat.get_items();
    let visiveis = 0;
    for (let i = 0; i < itens.get_count(); i++) {
      const it = itens.getItem(i);
      const v = String(it.get_value());
      const el = it.get_element();
      const mostra = !perm || v === atual || perm.includes(v);
      if (el) el.style.display = mostra ? '' : 'none';
      if (mostra) visiveis++;
    }
    // Só uma opção possível pelas regras: a caixa fica travada (mais clara, sem seta), para ficar claro que não dá para trocar
    const raiz = nat.get_element();
    if (raiz) raiz.toggleAttribute('data-em-lock', !!perm && visiveis <= 1);
  }

  function regraNatureza() {
    if (!mq.matches) return;
    const nat = combo('_drlCodNaturezaOperacao');
    if (!nat) return;
    const est = lerEstado();
    if (estadoAnt && (est.cli !== estadoAnt.cli || est.transp !== estadoAnt.transp || est.retirar !== estadoAnt.retirar)) pendente = true;
    estadoAnt = est;

    const atual = String(nat.get_value() || '');
    let perm = null, alvo = null;
    if (!est.cli) {
      perm = null;
    } else if (est.cli === '1') {
      perm = ['2', '23'];
      if (!perm.includes(atual)) alvo = '2';
    } else if (est.transp || est.retirar) {
      perm = atual === '23' ? ['24', '23'] : ['24'];
      if (atual !== '23' && atual !== '24') alvo = '24';
    } else {
      perm = ['1', '23'];
      if (!perm.includes(atual)) alvo = '1';
    }
    aplicarLista(nat, perm);

    if (!pendente) return;
    if (!alvo) { pendente = false; return; }
    const agora = Date.now();
    if (ultimoAlvo.v === alvo && agora - ultimoAlvo.t < 4000) return;   // nunca insiste em ciclo
    ultimoAlvo = { v: alvo, t: agora };
    const item = nat.findItemByValue(alvo);
    if (item) item.select(); else pendente = false;
  }


  // ---- Listas Natureza e Produto: sem "pulo" de tela e, no Produto, a lista só abre quando se digita (filtra a cada letra) ----
  let ultimaTecla = 0;
  const posicaoSegura = (fn) => { const y = window.scrollY; fn(); [30, 150, 400].forEach((t) => setTimeout(() => { if (Math.abs(window.scrollY - y) > 2 && !document.activeElement.matches('input:not(.rcbInput), textarea')) window.scrollTo(0, y); }, t)); };
  function ajustaCombos() {
    if (!mq.matches || !W.$find) return;
    [['AppContentPlaceHolder_drlCodProdutos', true]].forEach(([suf, soDigitando]) => {
      const el = document.querySelector('.RadComboBox[id$="' + suf + '"]:not([id*="modal"])');
      if (!el || el.__emCombo) return;
      let c = null;
      try { c = W.$find(el.id); } catch (_) { /* ainda não criado */ }
      if (!c) return;
      el.__emCombo = true;
      const inp = c.get_inputDomElement && c.get_inputDomElement();
      if (inp) ['keydown', 'input'].forEach((ev) => inp.addEventListener(ev, () => { ultimaTecla = Date.now(); }));
      c.add_dropDownOpening((sender, args) => {
        if (soDigitando && Date.now() - ultimaTecla > 4000) { args.set_cancel(true); return; }
        const y = window.scrollY;
        [30, 150, 400].forEach((t) => setTimeout(() => { if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y); }, t));
      });
    });
  }


  // Natureza: lista nativa do celular no lugar da caixa do sistema (a caixa continua na página, escondida, e recebe a escolha)
  let yNat = { y: 0, t: 0 };   // posição da tela ao trocar a natureza (volta a ela quando o sistema recarrega)
  const CLIENTE1_AUTO = false;   // natureza 2 colocar o cliente 1 sozinho (desligado: gerava recarregamentos)
  let cli1T = 0;   // guarda o pedido de "colocar cliente 1" (a caixa da Natureza é recriada quando o sistema recarrega a tela)
  function naturezaNativa() {
    document.querySelectorAll('.tableERP > tbody > tr').forEach((tr) => { const t = tr.firstElementChild; tr.toggleAttribute('data-em-cf', !!t && /^s*Consumidors+Final/i.test(t.textContent)); });
    const el = document.querySelector('.RadComboBox[id$="AppContentPlaceHolder_drlCodNaturezaOperacao"]');
    if (!el || !W.$find) return;
    let c = null;
    try { c = W.$find(el.id); } catch (_) { return; }
    if (!c || !c.get_items) return;
    const itens = c.get_items(), n = itens.get_count();
    if (!n) return;
    const pai = el.parentElement;
    let sel = pai.querySelector(':scope > select.em-nat-sel');
    const chave = n + '|' + Array.from({ length: n }, (_, i) => itens.getItem(i).get_value()).join(',');
    if (!sel) {
      sel = document.createElement('select');
      sel.className = 'em-nat-sel CaixaTexto';
      sel.addEventListener('change', () => {
        const it = c.findItemByValue(sel.value);
        yNat = { y: window.scrollY, t: Date.now() };
        if (CLIENTE1_AUTO && sel.value === '2') cli1T = Date.now();   // depois que o sistema aceitar a natureza, coloca o cliente 1 (Consumidor)
        sel.dataset.pend = sel.value; sel.dataset.pendT = String(Date.now());   // enquanto o sistema não confirma, a lista não volta ao valor antigo
        if (it) it.select();
      });
      el.insertAdjacentElement('afterend', sel);
      document.documentElement.setAttribute('data-em-natsel', '1');
      el.setAttribute('data-em-hide', '1');
    }
    if (sel.dataset.chave !== chave) {
      sel.dataset.chave = chave;
      sel.innerHTML = '';
      for (let i = 0; i < n; i++) {
        const it = itens.getItem(i), o = document.createElement('option');
        o.value = String(it.get_value());
        o.textContent = it.get_text();
        sel.appendChild(o);
      }
    }
    const v = String(c.get_value() || '');
    document.documentElement.setAttribute('data-em-nat', sel.dataset.pend || v);
    if (cli1T) {
      let ocupado = false;
      try { ocupado = W.Sys.WebForms.PageRequestManager.getInstance().get_isInAsyncPostBack(); } catch (_) { /* sem informação */ }
      if (Date.now() - cli1T > 15000) cli1T = 0;
      else if (v === '2' && !ocupado) {
        cli1T = 0;
        yNat = { y: window.scrollY, t: Date.now() };
        const cc = document.querySelector('[id$="_txtCodClientes"]');
        if (cc && cc.value.trim() !== '1') { cc.value = '1'; cc.dispatchEvent(new Event('input', { bubbles: true })); cc.dispatchEvent(new Event('change', { bubbles: true })); }
      }
    }
    if (sel.dataset.pend) {
      if (v === sel.dataset.pend || Date.now() - +sel.dataset.pendT > 6000) delete sel.dataset.pend;
      else return;
    }
    if (sel.value !== v && Array.from(sel.options).some((o) => o.value === v)) sel.value = v;
  }

  let agendado = false;
  function agendar() {
    if (agendado) return;
    agendado = true;
    // No máximo ~8 vezes por segundo, mesmo que a página mude sem parar (animações, passar o dedo sobre listas): não pesa o sistema
    setTimeout(() => requestAnimationFrame(() => { agendado = false; enhance(); syncPanels(); try { ajustaCombos(); naturezaNativa(); } catch (_) { /* opcional */ } }), 120);
  }
  const emLog = [];   // últimos erros e janelas que o sistema tentou abrir (aparece no Diagnóstico)
  window.addEventListener('error', (e) => { emLog.push('ERRO: ' + String(e.message).slice(0, 90) + ' @' + String(e.filename || '').split('/').pop() + ':' + e.lineno); if (emLog.length > 8) emLog.shift(); });
  let cliqueLog = [];
  try { cliqueLog = JSON.parse(sessionStorage.getItem('em-cliques') || '[]'); } catch (_) { /* ok */ }
  let calInfo = [];   // (observadores de diagnóstico removidos: pesavam a cada toque)
  const EM_VERSAO = '021352';   // carimbo de data/hora colocado ao publicar (aparece no botão do app)
  // Só no app: botão "Diagnóstico" (canto de baixo) que mostra, em texto, como estão os campos da Forma de Pagamento. Serve para tirar um print e achar defeitos.
  function diagnostico() {
    const L = [];
    L.push('== CALENDÁRIO (último que abriu)');
    calInfo.forEach((x) => L.push(x));
    L.push('== JANELAS / ERROS');
    L.push('PÁGINA: ' + location.href.slice(-110));
    L.push('VEIO DE: ' + String(document.referrer).slice(-110));
    L.push('== ÚLTIMOS TOQUES (alvo | href | onclick | surgiu na tela)');
    cliqueLog.forEach((c) => L.push(c.alvo + ' | ' + c.href + ' | ' + c.onclick + ' | ' + (c.surgiu.join(', ') || 'nada')));
    L.push('window.open pediu: ' + (window.__emAbriu || '(nada)'));
    emLog.forEach((x) => L.push(x));
    document.querySelectorAll('.modal, .em-modal, .RadWindow, [class*="rwWindow"]').forEach((m) => {
      const c = getComputedStyle(m), r = m.getBoundingClientRect();
      L.push((m.className || '').toString().slice(0, 30) + ' disp=' + c.display + ' vis=' + c.visibility + ' z=' + c.zIndex + ' pos=' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' iframe=' + (m.querySelector('iframe') ? (m.querySelector('iframe').getAttribute('src') || '').slice(-50) : '-'));
    });
    const cs = (e) => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return 'disp=' + c.display + ' vis=' + c.visibility + ' op=' + c.opacity + ' cor=' + c.color + ' h=' + Math.round(r.height) + ' w=' + Math.round(r.width); };
    const curto = (id) => String(id || '').replace(/^.*(ContentPlaceHolder1_AppContentPlaceHolder_)/, '');
    // Itens do pedido: valor, quantidade, total e a coluna "Var" (variação contra a tabela de preço), para entender o que ela mede
    const rc = document.querySelector('[id$="_txtCodClientes"]');
    const rtr = rc && rc.closest('tr');
    L.push('== CLIENTE (natureza=' + document.documentElement.getAttribute('data-em-nat') + ' pedido-cli1=' + cli1T + ' codigo=' + (rc ? rc.value : '-') + ')');
    if (rtr) rtr.querySelectorAll('input, select, textarea, a, span, div[id]').forEach((e) => { if (e.closest('.rcbSlide')) return; L.push(e.tagName + ' ' + curto(e.id) + ' type=' + (e.type || '-') + ' disp=' + getComputedStyle(e).display + ' val=' + String(e.value || '').slice(0, 20)); });
    L.push('== ITENS (nome | qtd | valor | total | var | tabela)');
    document.querySelectorAll('[id$="_dgdProdutos"] [id*="_lblValorTotal_"]').forEach((sp) => {
      const tr = sp.closest('tr'), n = idxDe(sp);
      const g = (suf) => { const e = tr.querySelector('[id$="' + suf + n + '"]'); return e ? e.textContent.trim() : '-'; };
      const ed = tr.querySelector('input[id*="_txtValorEditar_"]');
      L.push((g('_lblDescricao_') !== '-' ? g('_lblDescricao_') : g('_lblDescricaoEditar_')).slice(0, 22) + ' | ' + g('_lblQuantidade_') + ' | ' + (ed ? ed.value + '(edit)' : g('_lblValor_')) + ' | ' + sp.textContent.trim() + ' | VAR=' + g('_lblVariacaoValorVendaTabela_') + ' | ' + g('_lblProdutosPrecosTipos_'));
    });
    document.querySelectorAll('.PainelMaisOpcoes').forEach((p, i) => {
      L.push('== PAINEL ' + i + ' aberto=' + p.hasAttribute('data-em-open') + ' disp=' + getComputedStyle(p).display);
      p.querySelectorAll('select').forEach((s) => {
        const ops = Array.from(s.options).slice(0, 8).map((o) => o.value + '=' + (o.text || '(vazio)') + (o.hidden ? '[oculta]' : ''));
        L.push('SELECT ' + curto(s.id) + ' val=' + s.value + ' n=' + s.options.length + (s.hasAttribute('data-em-hide') ? ' ESCONDIDO' : '') + ' | ' + cs(s));
        L.push('   ' + ops.join(' ; '));
      });
      p.querySelectorAll('.RadComboBox').forEach((c) => L.push('RADCOMBO ' + curto(c.id) + ' | ' + cs(c)));
      p.querySelectorAll('input[type="button"], input[type="submit"], a.btn, button').forEach((b) => L.push('BOTAO ' + curto(b.id) + ' "' + (b.value || b.textContent || '').trim().slice(0, 20) + '" | ' + cs(b) + (b.closest('[data-em-vazio],[data-em-hide]') ? ' ESCONDIDO-POR-MIM' : '')));
      p.querySelectorAll('[data-em-vazio], [data-em-hide]').forEach((e) => L.push('ocultado: ' + e.tagName + ' ' + curto(e.id) + ' filhos=' + e.children.length));
    });
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:4000000;background:#fff;color:#000;overflow:auto;padding:10px;font:11px/1.35 monospace;white-space:pre-wrap;word-break:break-all';
    d.textContent = L.join('\n') + '\n\n(toque aqui para fechar)';
    d.addEventListener('click', () => d.remove());
    document.body.appendChild(d);
  }
  document.addEventListener('DOMContentLoaded', () => {
    enhance();
    try { ajustaCombos(); naturezaNativa(); } catch (_) { /* opcional */ }
    syncPanels();
    /* regra da Natureza removida */
    try { W.Sys.WebForms.PageRequestManager.getInstance().add_endRequest(() => {
      // monta a lista de Natureza na hora (antes de a tela ser desenhada) e volta à posição de antes: sem pisca e sem pulo
      try { naturezaNativa(); } catch (_) { /* opcional */ }
      if (Date.now() - yNat.t < 8000) { const y = yNat.y; window.scrollTo(0, y); requestAnimationFrame(() => window.scrollTo(0, y)); setTimeout(() => window.scrollTo(0, y), 150); }
      setTimeout(agendar, 80);
    }); } catch (_) { /* usa só o observador */ }
    new MutationObserver(agendar).observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'],
    });
    ['input', 'change', 'blur'].forEach((ev) => document.addEventListener(ev, (e) => { if (e.target && (/_txt(Descontos|DescontoPercentual|Acrescimos|CodClientes)$/.test(e.target.id || '') || (e.target.classList && e.target.classList.contains('em-nat-sel')))) agendar(); }, true));
    // Gravar bloqueado: o toque não chega ao sistema e avisa o que falta
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('input[id$="_btnGravar"][data-em-bloq]');
      if (!b) return;
      e.stopImmediatePropagation(); e.preventDefault();
      const d = document.createElement('div');
      d.textContent = 'Para gravar, informe: ' + b.getAttribute('data-em-bloq') + '.';
      d.style.cssText = 'position:fixed;left:12px;right:12px;top:16px;z-index:4000001;background:#b3261e;color:#fff;padding:12px 14px;border-radius:12px;font:600 15px sans-serif;text-align:center';
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 3000);
    }, true);
    document.addEventListener('click', () => { requestAnimationFrame(syncPanels); setTimeout(syncPanels, 60); setTimeout(syncPanels, 500); }, true);
    // Valor unitário acima do preço de tabela: não deixa o sistema receber (volta ao valor anterior e avisa)
    const acimaDaTabela = (vi) => {
      return false;   // sem bloqueio: o sistema não limita o acréscimo
      const tab = parseFloat(vi.dataset.emTab || '0');
      if (!(tab > 0) || !(num(vi.value) > tab + 0.004)) return false;
      const aviso = document.createElement('div');
      aviso.textContent = 'Valor acima da tabela (' + brl(tab) + '). Não é permitido acréscimo.';
      aviso.style.cssText = 'position:fixed;left:12px;right:12px;top:16px;z-index:4000001;background:#b3261e;color:#fff;padding:12px 14px;border-radius:12px;font:600 15px sans-serif;text-align:center';
      document.body.appendChild(aviso);
      setTimeout(() => aviso.remove(), 3500);
      vi.value = vi.dataset.emSalvo || fmt(tab);
      return true;
    };
    document.addEventListener('change', (e) => {
      const t = e.target;
      if (t && t.id && t.id.indexOf('_txtValorEditar_') > -1 && acimaDaTabela(t)) { e.stopImmediatePropagation(); e.preventDefault(); }
    }, true);
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[id*="_lnkAtualizarProduto_"]');
      const vi = a && a.closest('tr').querySelector('input[id*="_txtValorEditar_"]');
      if (vi && acimaDaTabela(vi)) { e.stopImmediatePropagation(); e.preventDefault(); }
    }, true);
    document.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('.em-filtros-barra')) document.documentElement.classList.toggle('em-filtros-abertos');
    }, true);
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('.em-novo-cli');
      if (!b || !mq.matches) return;
      e.preventDefault();
      abrirCadastro(b.href);
    }, true);

    // Ícone do calendário ao lado da data: se o sistema não abrir o calendário sozinho, abre aqui.
    const calendarioAberto = () => ['.datepicker-dropdown', '.ui-datepicker', '.bootstrap-datetimepicker-widget', '.daterangepicker', '.flatpickr-calendar.open']
      .some((s) => Array.from(document.querySelectorAll(s)).some((el) => el.tagName !== 'INPUT' && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'));
    document.addEventListener('click', (e) => {
      if (!mq.matches) return;
      let input = null, grupo = null;
      const icone = e.target.closest && e.target.closest('.input-group-append, .input-group-addon, .calendar');
      if (icone) {
        grupo = icone.closest('.input-group');
        input = grupo && grupo.querySelector('input');
      } else {
        for (let n = e.target, i = 0; n && i < 4 && !input; n = n.parentElement, i++) {
          if (n.tagName === 'INPUT' || !n.parentElement) continue;
          input = n.parentElement.querySelector(':scope > input.datepicker, :scope > input[type="datetime"]');
        }
      }
      if (!input) return;
      setTimeout(() => {
        if (calendarioAberto()) return;   // o sistema já abriu
        const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        const $ = w.jQuery;
        let ok = false;
        // Só usa o calendário que o sistema já criou para esse campo (não cria outro com formato diferente)
        if ($) {
          for (const el of [grupo, input]) {
            if (!el || ok) continue;
            try {
              if ($(el).data('datepicker')) { $(el).datepicker('show'); ok = true; }
              else if ($(el).data('DateTimePicker')) { $(el).data('DateTimePicker').show(); ok = true; }
            } catch (_) { /* tenta o próximo */ }
          }
        }
        if (!ok) { input.focus(); input.click(); }
      }, 150);
    }, true);
  });
})();
