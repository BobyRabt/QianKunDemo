const save = (key: string, value: string): void => {
    if (!key) {
        return;
    }
    window.localStorage.setItem(key, value);
};

const load = (key: string): string | null => {
    if (!key) {
        return null;
    }
    return window.localStorage.getItem(key);
};

const remove = (key: string): void => {
    if (!key) {
        return;
    }
    window.localStorage.removeItem(key);
};

export { save, load, remove };
