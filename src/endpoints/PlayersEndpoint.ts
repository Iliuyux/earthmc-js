import { HttpClient } from '../utils/HttpClient';
import { Player, PlayerTemplate } from '../types/player';
import { NamedRef } from '../types/common';

export class PlayersEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async list(): Promise<NamedRef[]> {
        return this.http.get<NamedRef[]>('/players');
    }

    public async get(query: string[]): Promise<Player[]>;
    public async get(query: string[], template: PlayerTemplate): Promise<Partial<Player>[]>;
    public async get(query: string[], template?: PlayerTemplate): Promise<Player[] | Partial<Player>[]> {
        const body: { query: string[]; template?: PlayerTemplate } = { query };
        if (template) body.template = template;
        return this.http.post<Player[] | Partial<Player>[]>('/players', body);
    }

    public async getOne(nameOrUuidOrDiscord: string): Promise<Player> {
        const results = await this.get([nameOrUuidOrDiscord]);
        return results[0];
    }
}