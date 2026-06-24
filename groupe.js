
async function getData() {
  const API_ENDPOINT = "https://worldcup26.ir/api/games";

  try {
    const response = await fetch(API_ENDPOINT, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        
      }
    });

    if (!response.ok) throw new Error(`Statut de réponse : ${response.status}`);

    const data = await response.json();

    
    const games = data.games ?? data;

    
    const results = games.map(g => ({
      id: g.id ?? g.game_id,
      date: g.date ?? g.match_date,
      equipe1: g.home_team ?? g.team1,
      equipe2: g.away_team ?? g.team2,
      score1: g.home_score ?? g.score1,
      score2: g.away_score ?? g.score2,
      status: g.status ?? g.match_status
    }));

    console.log("Résultats des matchs:", results);
    return results;
  } catch (err) {
    console.error(err.message);
    return null;
  }
}


getData();

