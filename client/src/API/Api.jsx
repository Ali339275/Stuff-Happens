const URI = 'http://localhost:3001/api';


export async function logIn(credentials) {

    const bodyObject = {
        username: credentials.username,
        password: credentials.password
    }

    
    const response = await fetch(URI + `/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(bodyObject)
    })
    if (response.ok) {
        const user = await response.json();
        console
        return user;

    } else {

        const err = await response.text()
        throw err;
    }
}

export async function logout() {
    const response = await fetch(URI + `/logout`, {
        method: 'POST',
        credentials: 'include',
    });
    if (response.ok)
        return null;
}


export async function getCurrentUser() {
    const response = await fetch(URI + `/login/current`, {
      method: 'GET',
      credentials: 'include',
    });
  
    if (response.status === 401) return null; // silently handle no user
    if (!response.ok) throw new Error('Unexpected server error');
  
    return await response.json();
  }


//this will create a new game in Games table and will generate 3 radnom cards for this game 
export async function createGame(userId) {
    const response = await fetch(URI + `/user/${userId}/game`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: 'active',
        start_time: new Date().toISOString(),
        end_time: null,
        failures: 0
      }),
    });
  
    if (!response.ok) throw new Error('Unexpected server error');
  
    return await response.json();
  }

//cards for specific game
export async function getCardsForGame(userId, gameId){
    const response = await fetch(URI + `/user/${userId}/game/${gameId}/cards/sorted`, {
        method: 'GET',
        credentials: 'include',
    }); //response will have sorted cards for a game and user


    if (!response.ok) throw new Error('Unexpected server error');

    const data = await response.json();

    return data;

}

export async function getUserHistory(userId){
    const response = await fetch(URI + `/user/${userId}/history`, {
        method: 'GET',
        credentials: 'include',
    })

    if (!response.ok) throw new Error('Unexpected server error');
  
    return await response.json();

}


  export async function getRandomCardForGame(userId, gameId) {
    const response = await fetch(URI + `/user/${userId}/game/${gameId}/cards/random-card`, {
      method: 'GET',
      credentials: 'include',
    });
  
    if (!response.ok) throw new Error('Unexpected server error');
  
    return await response.json(); // single card object
  }

export async function insertGameCard(userId, gameId, cardId, updates) {
    const response = await fetch(URI+ `/user/${userId}/game/${gameId}/cards/${cardId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(updates),
    });
  
    if (!response.ok) throw new Error('Failed to update game card');
    return await response.json();
  }

export async function updateGameStatus(userId, gameId, status) {
    const response = await fetch(URI + `/user/${userId}/game/${gameId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ status, end_time: new Date().toISOString() }),
    });
  
    if (!response.ok) throw new Error('Failed to update game status');
    return await response.json();
  }


export async function getResultForGame(userId, gameId) {
      const response = await fetch(URI + `/user/${userId}/game/${gameId}/result`, {
        method: 'GET',
        credentials: 'include',
      });
    
      if (!response.ok) throw new Error('Failed to get game result');
    
      const data = await response.json();
      return data; // returns string "won" or "lost"
    }

export async function getSortedCardsForGame(userId, gameId) {
      const response = await fetch(URI+ `/user/${userId}/game/${gameId}/cards/sorted`, {
        method: 'GET',
        credentials: 'include',
      });
    
      if (!response.ok) throw new Error('Failed to fetch sorted cards');
      return await response.json();
    }

export async function getGameProgress(userId, gameId){
  const response = await fetch(URI + `/user/${userId}/game/${gameId}/progress`, {
    method: 'GET',
    credentials: 'include',
  });

  if(!response.ok) throw new Error('Failed to fetch game progress');
  return await response.json();
}

export async function getGameCards(userId, gameId){
  const response = await fetch(URI + `/user/${userId}/game/${gameId}/allCards`, {
    method: 'GET',
    credentials: 'include',
  });

  if (!response.ok) throw new Error('Failed to fetch game cards');
  return await response.json();
}

export async function getGameCardsSummary(userId, gameId){
  const response = await fetch(URI + `/user/${userId}/game/${gameId}/cards/summary`, {
    method: 'GET',
    credentials: 'include',
  });

  if (!response.ok) throw new Error('Failed to fetch game cards');
  return await response.json();
}

