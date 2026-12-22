const STORAGE_KEY = "thrivvrs_free_resources_unlocked";
const listeners = new Set<() => void>();

export type ResourceGateSnapshot = "ssr" | "locked" | "unlocked";

function notifyListeners() {
    listeners.forEach((listener) => listener());
}

export function subscribeResourceGate(listener: () => void) {
    listeners.add(listener);

    if (typeof window === "undefined") {
        return () => {
            listeners.delete(listener);
        };
    }

    const handleStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) {
            listener();
        }
    };

    window.addEventListener("storage", handleStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", handleStorage);
    };
}

export function getResourceGateSnapshot(): ResourceGateSnapshot {
    if (typeof window === "undefined") {
        return "ssr";
    }

    return window.localStorage.getItem(STORAGE_KEY) === "true"
        ? "unlocked"
        : "locked";
}

export function getResourceGateServerSnapshot(): ResourceGateSnapshot {
    return "ssr";
}

export function unlockFreeResources() {
    if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, "true");
    }
    notifyListeners();
}
