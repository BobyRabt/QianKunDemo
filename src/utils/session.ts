const save = (key: string, value: string): void => {
    if (!key) {
        return;
    }
    window.sessionStorage.setItem(key, value);
};

const load = (key: string): string | null => {
    if (!key) {
        return null;
    }
    return window.sessionStorage.getItem(key);
};

const remove = (key: string): void => {
    if (!key) {
        return;
    }
    window.sessionStorage.removeItem(key);
};

export { save, load, remove };
