import { HttpClient } from '../utils/HttpClient';
import { Quarter } from '../types/quarter';

export class QuartersEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async list(): Promise<Array<{ name: string | null; uuid: string }>> {
        return this.http.get<Array<{ name: string | null; uuid: string }>>('/quarters');
    }

    public async get(uuids: string[]): Promise<Quarter[]> {
        return this.http.post<Quarter[]>('/quarters', { query: uuids });
    }

    public async getOne(uuid: string): Promise<Quarter> {
        const results = await this.get([uuid]);
        return results[0];
    }
}