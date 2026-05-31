export class EMCError extends Error {
    public readonly status: number;
    public readonly endpoint: string;
    public readonly raw?: unknown;

    constructor(message: string, status: number, endpoint: string, raw?: unknown) {
        super(message);
        this.name = 'EMCError';
        this.status = status;
        this.endpoint = endpoint;
        this.raw = raw;

        // Restore prototype chain for instanceof checks
        Object.setPrototypeOf(this, new.target.prototype);
    }
}