import { HttpClient } from '../utils/HttpClient';
import { ShopEntry } from '../types/shop';

export class ShopEndpoint {
    constructor(
        private readonly http: HttpClient,
        private readonly apiKey?: string
    ) {}

    public async get(query: string[]): Promise<ShopEntry[][]> {
        if (!this.apiKey) {
            throw new Error('[earthmc-js] An apiKey is required to fetch shop data.');
        }

        const body = {
            query,
            key: this.apiKey
        };

        const rawResults = await this.http.post<Record<string, ShopEntry>[]>('/shop', body);

        return rawResults.map(playerShops => Object.values(playerShops || {}));
    }

    public async getByPlayer(uuid: string): Promise<ShopEntry[]> {
        const results = await this.get([uuid]);
        return results[0] ?? [];
    }
}