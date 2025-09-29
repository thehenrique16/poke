let allPokemons = [];

/* Mantenha o seu trainerMap e container como estão */

async function fetchPokemons() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=200");
    const data = await response.json();

    const pokemons = await Promise.all(
        data.results.map(async (p) => {
            const res = await fetch(p.url);
            const details = await res.json();
            return {
                id: details.id,
                name: details.name,
                type: details.types.map(t => t.type.name).join("/"),
                img: details.sprites.other["official-artwork"].front_default || details.sprites.front_default,
                height: details.height / 10 + " m",
                weight: details.weight / 10 + " kg",
                abilities: details.abilities.map(a => a.ability.name).join(", "),
                trainers: trainerMap[details.name] || []
            };
        })
    );
    allPokemons = pokemons; // Atribui os pokémons à variável global
    renderPokemons(allPokemons);

    searchInput.addEventListener("input", () => {
        const filtered = allPokemons.filter(p =>
            p.name.toLowerCase().includes(searchInput.value.toLowerCase())
        );
        renderPokemons(filtered);
    });
}

function renderPokemons(list) {
    container.innerHTML = "";
    list.forEach(p => {
        const card = document.createElement("div");
        card.className = "pokemon-card";
        card.innerHTML = `
            <div class="pokemon-card-inner">
                <div class="pokemon-card-front">
                    <img src="${p.img}" alt="${p.name}">
                    <h3>${p.name}</h3>
                </div>
                <div class="pokemon-card-back">
                    <h3>${p.name}</h3>
                    <p><strong>Tipo:</strong> ${p.type}</p>
                    <p><strong>Altura:</strong> ${p.height}</p>
                    <p><strong>Peso:</strong> ${p.weight}</p>
                    <p><strong>Habilidades:</strong> ${p.abilities}</p>
                    ${
                        p.trainers.length > 0
                          ? `<div class="trainers">
                                <span>Utilizado por:</span>
                                ${p.trainers.map(tr => `<img src="${tr.img}" title="${tr.name}">`).join("")}
                            </div>`
                          : ""
                    }
                </div>
            </div>
        `;
        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });
        container.appendChild(card);
    });
}

/* Navbar smooth scroll */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href").substring(1);
        document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
    });
});

/**
 * @param {Object} newPokemonData - Dados do novo Pokémon a ser criado.
 * @param {string} newPokemonData.name - Nome do novo Pokémon.
 * @param {string} newPokemonData.type - Tipo(s) do novo Pokémon.
 * @param {string} newPokemonData.img - URL da imagem do novo Pokémon.
 * @param {string} newPokemonData.height - Altura do novo Pokémon.
 * @param {string} newPokemonData.weight - Peso do novo Pokémon.
 * @param {string} newPokemonData.abilities - Habilidades do novo Pokémon.
 */
async function createPokemon(newPokemonData) {
    // Simula uma requisição assíncrona com um pequeno delay de 500ms
    await new Promise(resolve => setTimeout(resolve, 500));

    // Gera um novo ID para o Pokémon
    const newId = allPokemons.length > 0 ? Math.max(...allPokemons.map(p => p.id)) + 1 : 1;

    // Cria o objeto completo do novo Pokémon
    const newPokemon = {
        id: newId,
        name: newPokemonData.name,
        type: newPokemonData.type,
        img: newPokemonData.img,
        height: newPokemonData.height,
        weight: newPokemonData.weight,
        abilities: newPokemonData.abilities,
        trainers: [] // Novo Pokémon não tem treinadores
    };

    // Adiciona o novo Pokémon à lista
    allPokemons.push(newPokemon);
    
    // Atualiza a interface
    renderPokemons(allPokemons);

    console.log(`Novo Pokémon "${newPokemon.name}" adicionado com sucesso!`);
    return newPokemon;
}

// Exemplo de como usar a nova função
// Imagine que esses dados venham de um formulário
const newPokemonExample = {
    name: "dragonite",
    type: "dragon/flying",
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
    height: "2.2 m",
    weight: "210.0 kg",
    abilities: "inner-focus, multiscale"
};

// Chama a função para adicionar o novo Pokémon
// createPokemon(newPokemonExample);
fetchPokemons();

/**
 * @param {number} pokemonId - O ID do Pokémon a ser removido.
 */
async function deletePokemon(pokemonId) {
    // Simula a latência de uma requisição de rede
    await new Promise(resolve => setTimeout(resolve, 500));

    const initialLength = allPokemons.length;
    // Cria uma nova lista sem o Pokémon que queremos deletar
    allPokemons = allPokemons.filter(p => p.id !== pokemonId);

    if (allPokemons.length < initialLength) {
        // Renderiza a lista atualizada
        renderPokemons(allPokemons);
        console.log(`Pokémon com ID ${pokemonId} removido com sucesso!`);
    } else {
        console.log(`Pokémon com ID ${pokemonId} não encontrado.`);
    }
}

/**
 * @param {Object} pokemonToUpdate - O Pokémon com os dados a serem atualizados, incluindo o ID.
 * @param {number} pokemonToUpdate.id - O ID do Pokémon a ser atualizado.
 */
async function updatePokemon(pokemonToUpdate) {
    // Simula a latência de uma requisição de rede
    await new Promise(resolve => setTimeout(resolve, 500));

    // Encontra o índice do Pokémon na lista
    const index = allPokemons.findIndex(p => p.id === pokemonToUpdate.id);

    if (index !== -1) {
        // Atualiza os dados do Pokémon, mantendo as propriedades que não foram alteradas
        allPokemons[index] = { ...allPokemons[index], ...pokemonToUpdate };
        
        // Renderiza a lista atualizada
        renderPokemons(allPokemons);
        console.log(`Pokémon "${pokemonToUpdate.name}" atualizado com sucesso!`);
    } else {
        console.log(`Pokémon com ID ${pokemonToUpdate.id} não encontrado.`);
    }
}