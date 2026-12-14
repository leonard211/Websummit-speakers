const oradores = [
  { nome: "Ana Silva", tema: "IA", empresa: "TechLab" },
  { nome: "João Costa", tema: "Web", empresa: "DevHub" },
  { nome: "Maria Lopes", tema: "IA", empresa: "DataLab" },
  { nome: "Rui Santos", tema: "Cibersegurança",
    empresa: "SecureLab" },
  { nome: "Sofia Martins", tema: "Web", empresa: "PixelWorks" },
  { nome: "Pedro Almeida", tema: "Cibersegurança", empresa: "NetGuard" }
];

oradores.forEach((orador, indice) => {
  console.log(`${indice + 1}. ${orador.nome}`);
});

const empresas = oradores.map(orador => orador.empresa);
console.log(empresas);

const especialistasIA = oradores.filter(orador => {
  return orador.tema === "IA";
});
console.log(especialistasIA);

const lista = document.querySelector("#lista");
const campoPesquisa = document.querySelector("#pesquisa");
const campoTema = document.querySelector("#tema");
const total = document.querySelector("#total");
const limpar = document.querySelector("#limpar");

function apresentarOradores(dados) {
  lista.replaceChildren();
  total.textContent = `${dados.length} resultado(s)`;

  if (dados.length === 0) {
    const aviso = document.createElement("p");
    aviso.textContent = "Nenhum orador encontrado.";
    lista.append(aviso);
    return;
  }

  dados.forEach(orador => {
    const cartao = document.createElement("article");
    cartao.classList.add("cartao");
    const nome = document.createElement("h2");
    nome.textContent = orador.nome;
    const tema = document.createElement("p");
    tema.textContent = orador.tema;
    const empresa = document.createElement("p");
    empresa.textContent = orador.empresa;
    cartao.append(nome, tema, empresa);
    lista.append(cartao);
  });
}

// ALTERAÇÃO (Ex. 4): opções do seletor geradas a partir dos dados
const temasUnicos = [...new Set(
  oradores.map(orador => orador.tema)
)];

temasUnicos.forEach(tema => {
  const opcao = document.createElement("option");
  opcao.value = tema;
  opcao.textContent = tema;
  campoTema.append(opcao);
});

function atualizar() {
  const pesquisa = campoPesquisa.value.trim().toLowerCase();
  const tema = campoTema.value;

  const resultados = oradores.filter(orador => {
    // ALTERAÇÃO (Ex. 4): pesquisa também pela empresa
    const nomeValido = orador.nome.toLowerCase()
      .includes(pesquisa);
    const empresaValida = orador.empresa.toLowerCase()
      .includes(pesquisa);
    const temaValido = tema === "" || orador.tema === tema;
    return (nomeValido || empresaValida) && temaValido;
  });

  apresentarOradores(resultados);
}

campoPesquisa.addEventListener("input", atualizar);
campoTema.addEventListener("change", atualizar);

limpar.addEventListener("click", () => {
  campoPesquisa.value = "";
  campoTema.value = "";
  atualizar();
});

atualizar(); 