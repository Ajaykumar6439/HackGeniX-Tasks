async function getPokemon() {
  const name = document
    .getElementById("pokemonName")
    .value.toLowerCase()
    .trim();

  const result = document.getElementById("result");

  result.innerHTML = "Loading...";

  if (name === "") {
    result.innerHTML = "Please enter a Pokemon name";
    return;
  }

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if (response.status === 404) {
      result.innerHTML = "Pokemon not found! Try another name.";
      return;
    }

    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    const data = await response.json();

    const abilities = data.abilities
      .map((item) => item.ability.name)
      .join(", ");

    result.innerHTML = `
            <h3>${data.name}</h3>
            <img src="${data.sprites.front_default}" width="150">
            <p>Height: ${data.height}</p>
            <p>Abilities: ${abilities}</p>
        `;
  } catch (error) {
    result.innerHTML = "Unable to load Pokemon. Try again!";
  }
}
