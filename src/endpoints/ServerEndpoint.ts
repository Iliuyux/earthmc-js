import { HttpClient } from '../utils/HttpClient';
import { ServerInfo } from '../types/server';

export class ServerEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async get(): Promise<ServerInfo> {
        return this.http.get<ServerInfo>('/');
    }
}