const CHANNEL_NAME = "quiznest:auth";

let channel: BroadcastChannel | null = null;

function getChannel(): BroadcastChannel | null {
    if (typeof BroadcastChannel === "undefined") return null;

    channel ??= new BroadcastChannel(CHANNEL_NAME);

    return channel;
}

/** Tell other tabs that the session ended (logout, 401, etc.). */
export function signalLogout(): void {
    getChannel()?.postMessage("logout");
}

export function onRemoteLogout(handler: () => void): () => void {
    const target = getChannel();

    if (!target) return () => {};

    const listener = (event: MessageEvent) => {
        if (event.data === "logout") handler();
    };

    target.addEventListener("message", listener);

    return () => target.removeEventListener("message", listener);
}