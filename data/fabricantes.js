// Só "id" (único, sem espaços) e "nome" são obrigatórios.
// Logo: salve o arquivo em img/logos/ e escreva logo: "img/logos/toyota.svg"
window.FABRICANTES = [
  {
    id: "exemplo", nome: "Marca Exemplo", pais: "País fictício", fundacao: 2000, logo: "",
    modelos:   [{ nome: "Modelo A", categoria: "Hatch", lancamento: 2024, motorizacao: "Flex", fonte: "" }],
    fabricas:  [{ nome: "Fábrica 1", cidade: "Cidade X", pais: "País Y", producao: "Modelo A", fonte: "" }],
    diretoria: [{ nome: "Pessoa Exemplo", cargo: "Presidente", desde: 2022, fonte: "" }],
    balancos:  [{ ano: 2025, moeda: "USD", receita: "10 bi", lucroLiquido: "1 bi", veiculosVendidos: "500 mil", fonte: "" }]
  },
  { id: "byd", nome: "BYD", pais: "China" },
  { id: "fiat", nome: "Fiat", pais: "Itália" },
  { id: "ford", nome: "Ford", pais: "Estados Unidos" },
  { id: "hyundai", nome: "Hyundai", pais: "Coreia do Sul" },
  { id: "toyota", nome: "Toyota", pais: "Japão", logo: "img/logos/Logo-Toyota(1).png" },
  { id: "volkswagen", nome: "Volkswagen", pais: "Alemanha" }
];
