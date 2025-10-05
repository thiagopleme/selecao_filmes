function selecionarEstilo() {
  let opcao = prompt(
    "Escolha o número do seu estilo favorito:\n" +
    "1 - Ação\n" +
    "2 - Comédia\n" +
    "3 - Drama\n" +
    "4 - Terror\n" +
    "5 - Ficção Científica\n" +
    "6 - Romance"
  );

  let estilo;

  switch (opcao) {
    case "1":
      estilo = "Ação";
      break;
    case "2":
      estilo = "Comédia";
      break;
    case "3":
      estilo = "Drama";
      break;
    case "4":
      estilo = "Terror";
      break;
    case "5":
      estilo = "Ficção Científica";
      break;
    case "6":
      estilo = "Romance";
      break;
    default:
      estilo = null;
      alert("Opção inválida! Por favor, escolha um número de 1 a 6.");
  }

  if (estilo) {
    document.getElementById("resultado").innerText =
      "Seu estilo de filme favorito é: " + estilo;
  } else {
    document.getElementById("resultado").innerText = "";
  }
}
