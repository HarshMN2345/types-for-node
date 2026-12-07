/**
 * The HTTP request object passed to the user function.
 */
export interface RuntimeRequest {
    /** Auto-parsed body based on content-type. JSON content returns parsed object, otherwise returns bodyText. */
    readonly body: any;
    /** Raw body text (alias for bodyText). */
    readonly bodyRaw: string;
    /** Body decoded as UTF-8 string. */
    readonly bodyText: string;
    /** Body parsed as JSON. */
    readonly bodyJson: any;
    /** Raw body as binary buffer. */
    readonly bodyBinary: ArrayBuffer;
    /** HTTP request headers (lowercase keys). */
    readonly headers: Record<string, string>;
    /** HTTP method (GET, POST, etc.). */
    readonly method: string;
    /** Request host (without port). */
    readonly host: string;
    /** URL scheme (http or https). */
    readonly scheme: string;
    /** Parsed query parameters. */
    readonly query: Record<string, string>;
    /** Raw query string (without leading ?). */
    readonly queryString: string;
    /** Server port number. */
    readonly port: number;
    /** Full reconstructed URL. */
    readonly url: string;
    /** URL path (without query string). */
    readonly path: string;
    /** Native Fetch API Request, built on first access. Throws on Node.js < 18 and for methods the Request class rejects. */
    readonly raw: NativeRequest;
}
/**
 * The response output returned from response builder methods.
 */
export interface RuntimeOutput {
    /** Response body. */
    body: string | ArrayBuffer;
    /** HTTP status code. */
    statusCode: number;
    /** Response headers. */
    headers: Record<string, string>;
}
/**
 * The global Fetch API Request when the consumer's types declare one (DOM lib or @types/node 18+), otherwise unknown.
 */
export type NativeRequest = typeof globalThis extends {
    Request: {
        prototype: infer R;
    };
} ? R : unknown;
/**
 * Chunks accepted by sendStream.
 */
export type RuntimeStreamSource = Iterable<any> | AsyncIterable<any> | string | Uint8Array;
/**
 * The streamed response output returned from sendStream.
 */
export interface RuntimeStreamOutput {
    /** Chunks written to the response as they arrive. */
    stream: RuntimeStreamSource;
    /** HTTP status code. */
    statusCode: number;
    /** Response headers. */
    headers: Record<string, string>;
}
/**
 * The response builder object with convenience methods.
 */
export interface RuntimeResponse {
    /** Send a string response (alias for text). */
    send(body: string, statusCode?: number, headers?: Record<string, string>): RuntimeOutput;
    /** Send a UTF-8 text response. */
    text(body: string, statusCode?: number, headers?: Record<string, string>): RuntimeOutput;
    /** Send a binary response. */
    binary(bytes: ArrayBuffer, statusCode?: number, headers?: Record<string, string>): RuntimeOutput;
    /** Send a JSON response (auto-sets content-type header). */
    json(obj: any, statusCode?: number, headers?: Record<string, string>): RuntimeOutput;
    /** Send an empty 204 response. */
    empty(): RuntimeOutput;
    /** Send a redirect response (default 301). */
    redirect(url: string, statusCode?: number, headers?: Record<string, string>): RuntimeOutput;
    /** Stream a response from an iterable or async iterable of chunks. */
    sendStream(source: RuntimeStreamSource, statusCode?: number, headers?: Record<string, string>): RuntimeStreamOutput;
}
/**
 * The execution context passed to the user function.
 */
export interface RuntimeContext {
    /** The incoming HTTP request. */
    readonly req: RuntimeRequest;
    /** The response builder. */
    readonly res: RuntimeResponse;
    /** Write log messages. */
    log(...messages: any[]): void;
    /** Write error messages. */
    error(...messages: any[]): void;
}
//# sourceMappingURL=index.d.ts.map