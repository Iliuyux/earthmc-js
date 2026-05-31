import { HttpClient } from '../utils/HttpClient';
import { Town, TownTemplate } from '../types/town';
import { NamedRef } from '../types/common';

export class TownsEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async list(): Promise<NamedRef[]> {
        return this.http.get<NamedRef[]>('/towns');
    }

    public async get(query: string[]): Promise<Town[]>;
    public async get(query: string[], template: TownTemplate): Promise<Partial<Town>[]>;
    public async get(query: string[], template?: TownTemplate): Promise<Town[] | Partial<Town>[]> {
        const body: { query: string[]; template?: TownTemplate } = { query };
        if (template) {
            body.template = template;
        }
        return this.http.post<Town[] | Partial<Town>[]>('/towns', body);
    }

    public async getOne(nameOrUuid: string): Promise<Town> {
        const results = await this.get([nameOrUuid]);
        return results[0];
    }

    public async getAll(): Promise<Town[]> {
        const list = await this.list();
        const uuids = list.map((t) => t.uuid);
        return this.get(uuids);
    }
}