import { HttpClient } from '../utils/HttpClient';
import { Nation, NationTemplate } from '../types/nation';
import { NamedRef } from '../types/common';

export class NationsEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async list(): Promise<NamedRef[]> {
        return this.http.get<NamedRef[]>('/nations');
    }

    public async get(query: string[]): Promise<Nation[]>;
    public async get(query: string[], template: NationTemplate): Promise<Partial<Nation>[]>;
    public async get(query: string[], template?: NationTemplate): Promise<Nation[] | Partial<Nation>[]> {
        const body: { query: string[]; template?: NationTemplate } = { query };
        if (template) body.template = template;
        return this.http.post<Nation[] | Partial<Nation>[]>('/nations', body);
    }

    public async getOne(nameOrUuid: string): Promise<Nation> {
        const results = await this.get([nameOrUuid]);
        return results[0];
    }
}