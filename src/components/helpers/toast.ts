export interface Toast { id: number; message: string }

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export function toast(message: string) {
    const id = nextId++;
    toasts = [...toasts, { id, message }];
    emit();
    window.setTimeout(() => dismissToast(id), 5000);
}

export function dismissToast(id: number) {
    toasts = toasts.filter((entry) => entry.id !== id);
    emit();
}

export const subscribeToToasts = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

export const getToasts = () => toasts;