/**
 * ! A API do TheMovieDB diz que precisamos de uma "URL Base + caminho imagem" para podermos
 * ! acessar a thumb dos filmes. Por isso, temos o método getBaseURL() que pega essa URL Base
 * ! assim que nosso arquivo.js é carregado. Depois pegamos o caminho das imagens de acordo com
 * ! o filme que o usuário pesquisou
 * **/

const form = document.getElementById("form");
const movieTitleContainer = document.getElementById("movie-title-in-input");
const movieFoundContainer = document.getElementById("movies-container");

// ? Onde ficará a URL Base para podermos acessar as thumbs dos filmes
let baseURL = "";

async function getBaseURL() {
  const url =
    "https://api.themoviedb.org/3/configuration?api_key=882f1602c065b5da41594156171d0b01";

  try {
    const response = await fetch(url);
    const configData = await response.json();

    // ? URL Base + Tamanho da imagem, que está com 200 de largura
    baseURL = `${configData.images.secure_base_url}w200`;
  } catch (error) {
    console.log("Erro ao busca da URL Base: " + error);
  }
}

async function requestMovie(movieName) {
  // ? Se não tivermos pegado "baseURL", o return para a function
  if (!baseURL) {
    console.log("Aguardando URL Base das imagens...");
    return;
  }

  const url = `/api/search?query=${encodeURIComponent(movieName)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    data.results.forEach((movie) => {
      // ? Se o filme não tiver thumb o return para a function e pula pro próximo filme
      if (!movie.poster_path) return;

      // ? Criamos uma div (com a classe "movie-card") pra guardar as informações do filme
      const movieElement = document.createElement("div");
      movieElement.classList.add("movie-card");

      // ? Criamos um elemento img
      const imagem = document.createElement("img");

      // ? Juntamos a URL Base com o caminho da imagem do filme
      imagem.src = `${baseURL}${movie.poster_path}`;
      imagem.alt = movie.title;

      // ? Criamos um elemento p para colocar o nome do filme
      const title = document.createElement("p");
      title.textContent = movie.title;

      // ? Colocamos a imagem + título no container do filme
      movieElement.appendChild(imagem);
      movieElement.appendChild(title);

      // ? Adicionamos o container do filme no com todos os outros resultados
      movieFoundContainer.appendChild(movieElement);
    });
  } catch (error) {
    console.log("Houve um erro: " + error);
  }
}

// ? Roda quando o usuário apertar o botão de pesquisar o filme
form.addEventListener("submit", function (event) {
  // ? Apaga os filmes encontrados da antiga pesquisa
  movieFoundContainer.innerHTML = "";

  event.preventDefault();

  // ? Diz que só pode apertar o botão se inserir o título de um filme
  if (!movieTitleContainer.value) {
    alert("Put a movie title in input");
  }

  requestMovie(movieTitleContainer.value);
});

// ? Já chegamos pegando a URL Base das imagens
getBaseURL();
