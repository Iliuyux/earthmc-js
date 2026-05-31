import { EMCError } from './errors';

export interface EarthMCClientOptions {
    apiKey?: string;
    baseUrl?: string;
    timeout?: number;
}

export class HttpClient {
    private readonly baseUrl: string;
    private readonly apiKey?: string;
    private readonly timeout: number;

    constructor(options: EarthMCClientOptions) {
        this.baseUrl = options.baseUrl ?? 'https://api.earthmc.net/v4';
        this.apiKey = options.apiKey;
        this.timeout = options.timeout ?? 10000;
    }

    private async request<T>(endpoint: string, init?: RequestInit): Promise<T> {
        const url = `${this.baseUrl}${endpoint}`;
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), this.timeout);

        const headers = new Headers(init?.headers);
        if (this.apiKey) {
            headers.set('Authorization', `Bearer ${this.apiKey}`);
        }
        if (init?.body) {
            headers.set('Content-Type', 'application/json');
        }

        try {
            const response = await fetch(url, { ...init, headers, signal: controller.signal });
            clearTimeout(id);

            if (!response.ok) {
                let raw: unknown;
                try {
                    raw = await response.json();
                } catch {
                    raw = await response.text();
                }
                throw new EMCError(`HTTP ${response.status} on ${endpoint}`, response.status, endpoint, raw);
            }

            return (await response.json()) as T;
        } catch (error: any) {
            clearTimeout(id);
            if (error instanceof EMCError) {
                throw error;
            }
            if (error.name === 'AbortError') {
                throw new EMCError(`Request timed out after ${this.timeout}ms`, 408, endpoint);
            }
            throw new EMCError(`Network error: ${error.message}`, 0, endpoint);
        }
    }

    public async get<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'GET' });
    }

    public async post<T>(endpoint: string, body: object): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
        });
    }
}