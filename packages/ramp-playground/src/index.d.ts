export interface RampEffect {
	type: string;
	[option: string]: unknown;
}

export interface GeneratePayload {
	template?: string;
	seed?: number;
	shader?: string;
	colors?: string[];
	contrast?: number;
	count?: number;
	falloff?: number;
	rotation?: number;
	effects?: RampEffect[];
	[option: string]: unknown;
}

export interface GenerateOptions {
	apiKey?: string;
	baseUrl?: string;
	headers?: HeadersInit;
	signal?: AbortSignal;
	fetch?: typeof globalThis.fetch;
}

export class RampApiError extends Error {
	constructor(response: Response, body: string);
	status: number;
	body: string;
}

export function generate(
	payload: GeneratePayload,
	options?: GenerateOptions,
): Promise<Response>;
