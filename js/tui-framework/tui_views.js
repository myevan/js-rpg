class TuiGameView {
    static __instance = null;

    static touch() {
        if (TuiGameView.__instance) {
            return TuiGameView.__instance;
        } else {
            TuiGameView.__instance = new TuiGameView();
            return TuiGameView.__instance;
        }
    }

    constructor() {
        var display = new ROT.Display();
        var container = display.getContainer();
        document.body.appendChild(container);
        document.addEventListener('keydown', this.__onKeyDown.bind(this));

        this.display = display;
        this.evtMgr = new EventManager();
    }

    __onKeyDown(event) {
        switch (event.key) {
            case 'ArrowUp':
                this.evtMgr.emit(ON_KEY_DOWN, Vector2.UP);
                break;
            case 'ArrowDown':
                this.evtMgr.emit(ON_KEY_DOWN, Vector2.DOWN);
                break;
            case 'ArrowLeft':
                this.evtMgr.emit(ON_KEY_DOWN, Vector2.LEFT);
                break;
            case 'ArrowRight':
                this.evtMgr.emit(ON_KEY_DOWN, Vector2.RIGHT);
                break;
            default:
                console.debug(`__onKeyDown(unhandled_key:${event.key})`);
                break;
        }
    }

    _onKeyDown(event) {
    }
}