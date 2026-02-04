const axios = require('axios');

class PokemonService {
    constructor() {
        if (PokemonService.instance) return PokemonService.instance;
        this.api = axios.create({ baseURL: 'https://pokeapi.co/api/v2/' });
        PokemonService.instance = this;
    }

    /**
     * Factory Pattern: Standardizes the data shape
     */
    pokemonFactory(raw) {
        return {
            id: raw.id,
            name: raw.name,
            type: raw.types.map(t => t.type.name).join(', '),
            moves: raw.moves.slice(0, 5).map(m => m.move.name),
            sprite: raw.sprites.front_default
        };
    }

    async getSortedList() {
        const response = await this.api.get('pokemon?limit=1000');
        // Alphabetical Sort requirement
        return response.data.results.sort((a, b) => a.name.localeCompare(b.name));
    }

    async getDetails(idOrName) {
        const response = await this.api.get(`pokemon/${idOrName.toLowerCase()}`);
        return this.pokemonFactory(response.data);
    }
}

module.exports = new PokemonService();