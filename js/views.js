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
        this.mode = null;
    }

    bindMode(mode) {
        this.mode = mode;
        this.mode.onViewBound(this);
        return this;
    }

    invalidate() {
        console.assert(this.mode, "NOT_BOUND_MODE");
        this.display.clear();
        this.mode.ctxSvc.ctxCharMgr.foreach(ctxChar => {
            this.display.draw(ctxChar.pos.x, ctxChar.pos.y, ctxChar.getCode());
        });
        return this;
    }

    __onKeyDown(event) {
        this.mode.onKeyDown(event);
    }

}