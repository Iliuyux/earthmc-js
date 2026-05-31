import { EMCEventMap, EMCEventName } from '../types/events';

type Handler<T> = (data: T) => void;

// TODO: Implement a better way of handling events
export class EventStream {
    private controller: AbortController | null = null;
    private readonly listeners = new Map<string, Set<Handler<any>>>();

    constructor(
        private readonly baseUrl: string,
        private readonly apiKey?: string
    ) {}

    public get isConnected(): boolean {
        return this.controller !== null && !this.controller.signal.aborted;
    }

    public connect(events: EMCEventName[]): this {
        if (!this.apiKey) {
            throw new Error('[earthmc-js] An apiKey is required to connect to the EventStream.');
        }
        if (this.controller) {
            this.close();
        }

        this.controller = new AbortController();

        let urlString = `${this.baseUrl}/events`;
        if (events.length > 0) {
            urlString += `?listen=${events.join(',')}`;
        }

        fetch(urlString, {
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Accept': 'text/event-stream'
            },
            signal: this.controller.signal
        }).then(response => {
            if (!response.ok) {
                this.emit('error', new Error(`HTTP ${response.status} ${response.statusText}`));
                return;
            }

            this.readStream(response.body).catch(err => {
                if (err.name !== 'AbortError') this.emit('error', err);
            });

        }).catch(err => {
            if (err.name !== 'AbortError') this.emit('error', err);
        });

        return this;
    }

    private async readStream(body: any) {
        if (!body) return;

        const decoder = new TextDecoder();
        let buffer = '';

        const processBuffer = () => {
            const lines = buffer.split(/\r?\n/);
            buffer = lines.pop() || '';

            let currentEvent = '';
            let currentData = '';

            for (const line of lines) {
                if (line.startsWith('event:')) {
                    currentEvent = line.slice(6).trim();
                } else if (line.startsWith('data:')) {
                    currentData = line.slice(5).trim();
                } else if (line === '') {
                    if (currentEvent && currentData) {
                        try {
                            const payload = JSON.parse(currentData);
                            this.emit(currentEvent, payload.data ?? payload);
                        } catch (e) {

                        }
                    }
                    currentEvent = '';
                    currentData = '';
                }
            }
        };

        if (typeof body[Symbol.asyncIterator] === 'function') {
            for await (const chunk of body) {
                buffer += decoder.decode(chunk, { stream: true });
                processBuffer();
            }
        }
        else if (typeof body.getReader === 'function') {
            const reader = body.getReader();
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                if (value) {
                    buffer += decoder.decode(value, { stream: true });
                    processBuffer();
                }
            }
        }
    }

    public on<K extends EMCEventName>(event: K, handler: Handler<EMCEventMap[K]>): this {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event)!.add(handler);
        return this;
    }

    public off<K extends EMCEventName>(event: K, handler: Handler<EMCEventMap[K]>): this {
        this.listeners.get(event)?.delete(handler);
        return this;
    }

    public once<K extends EMCEventName>(event: K, handler: Handler<EMCEventMap[K]>): this {
        const wrapper = (data: EMCEventMap[K]) => {
            handler(data);
            this.off(event, wrapper);
        };
        return this.on(event, wrapper);
    }

    public close(): void {
        if (this.controller) {
            this.controller.abort();
            this.controller = null;
        }
    }

    public onError(handler: Handler<any>): this {
        if (!this.listeners.has('error')) {
            this.listeners.set('error', new Set());
        }
        this.listeners.get('error')!.add(handler);
        return this;
    }

    private emit(event: string, data: any): void {
        this.listeners.get(event)?.forEach(handler => handler(data));
    }
}