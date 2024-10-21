import EventEmitter from 'events';

const ee = new EventEmitter();

export const emit = (eventName: string, message?: any) => {
    ee.emit(eventName, message || '');
};

export const listen = (eventName: string, callback: (message?: any) => void) => {
    ee.on(eventName, callback);
};

export const unlisten = (eventName: string, callback: (message?: any) => void) => {
    ee.off(eventName, callback);
}