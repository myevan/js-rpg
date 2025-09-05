class InputConfig {
    constructor() {
        this.keyToReqCode = {
            'k': REQ_MOVE_UP,
            'j': REQ_MOVE_DOWN,
            'h': REQ_MOVE_LEFT,
            'l': REQ_MOVE_RIGHT,
        };
    }

    getRequestCodeByKey(key) {
        return this.keyToReqCode[key];
    }
}