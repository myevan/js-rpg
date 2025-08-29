class EventManager {
    constructor() {
        this.eventToListenerList = {};
    }

    addListener(event, listener) {
        if (!this.eventToListenerList[event]) {
            this.eventToListenerList[event] = [];
        }
        this.eventToListenerList[event].push(listener);
        return this;
    }

    removeListener(event, listener) {
        if (!this.eventToListenerList[event]) {
            return this;
        }
        this.eventToListenerList[event] = this.eventToListenerList[event].filter(l => l !== listener);
        return this;
    }

    emit(event, ...args) {
        if (!this.eventToListenerList[event]) {
            return this;
        }
        for (var listener of this.eventToListenerList[event]) {
            listener(...args);
        }
        return this;
    }
}

class GlobalEventManager extends EventManager {
    static __instance = null;

    static getInstance() {
        if (GlobalEventManager.__instance) {
            return GlobalEventManager.__instance;
        } else {
            GlobalEventManager.__instance = new GlobalEventManager();
            return GlobalEventManager.__instance;
        }
    }
}