import { HttpClient, EarthMCClientOptions } from './utils/HttpClient';
import { EventStream } from './events/EventStream';

import { ServerEndpoint } from './endpoints/ServerEndpoint';
import { TownsEndpoint } from './endpoints/TownsEndpoint';
import { NationsEndpoint } from './endpoints/NationsEndpoint';
import { PlayersEndpoint } from './endpoints/PlayersEndpoint';
import { QuartersEndpoint } from './endpoints/QuartersEndpoint';
import { NearbyEndpoint } from './endpoints/NearbyEndpoint';
import { LocationEndpoint } from './endpoints/LocationEndpoint';
import { OnlineEndpoint } from './endpoints/OnlineEndpoint';
import { ShopEndpoint } from './endpoints/ShopEndpoint';

export class EarthMCClient {
    private readonly http: HttpClient;

    public readonly server: ServerEndpoint;
    public readonly towns: TownsEndpoint;
    public readonly nations: NationsEndpoint;
    public readonly players: PlayersEndpoint;
    public readonly quarters: QuartersEndpoint;
    public readonly nearby: NearbyEndpoint;
    public readonly location: LocationEndpoint;
    public readonly online: OnlineEndpoint;
    public readonly shop: ShopEndpoint;
    public readonly events: EventStream;

    constructor(options: EarthMCClientOptions = {}) {
        const baseUrl = options.baseUrl ?? 'https://api.earthmc.net/v4';

        this.http = new HttpClient({ ...options, baseUrl });

        this.server = new ServerEndpoint(this.http);
        this.towns = new TownsEndpoint(this.http);
        this.nations = new NationsEndpoint(this.http);
        this.players = new PlayersEndpoint(this.http);
        this.quarters = new QuartersEndpoint(this.http);
        this.nearby = new NearbyEndpoint(this.http);
        this.location = new LocationEndpoint(this.http);
        this.online = new OnlineEndpoint(this.http);
        this.shop = new ShopEndpoint(this.http);

        this.events = new EventStream(baseUrl, options.apiKey);
    }
}