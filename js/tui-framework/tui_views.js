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
        document.addEventListener('keydown', this._onKeyDown.bind(this));

        this.display = display;
    }

    alert(message) {
        alert(message);
    }

    _onKeyDown(event) {
        console.debug(`__onKeyDown(unhandled_key:${event.key})`);
    }
}