export default async function handler(request, response) {
  // nome do filme que o frontend enviou (/api/search?query=Batman)
  const movieQuery = request.query.query;

  // token guardado na Vercel
  const authToken = process.env.TMDB_AUTH_TOKEN;

  // URL real da API
  const tmdbUrl = `https://api.themoviedb.org/3/search/movie?query=${movieQuery}`;

  try {
    const tmdbResponse = await fetch(tmdbUrl, {
      method: "GET",
      headers: {
        Authorization: authToken,
      },
    });
    const data = await tmdbResponse.json();

    // envia os dados de volta para o frontend
    return response.status(200).json(data);
  } catch (error) {
    return response
      .status(500)
      .json({ error: "Erro ao conectar com a API de filmes." });
  }
}
