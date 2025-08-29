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
        this.display = display;

        this.networkSvc = null;
    }

    bindNetworkService(networkSvc) {
        console.assert(this.networkSvc == null, "ALREADY_BOUND_NETWORK_SERVICE");
        this.networkSvc = networkSvc;
        this.networkSvc.evtMgr.addListener(ON_CHARACTER_LIST_LOADED, this.render.bind(this));
        return this;
    }

    render() {
        console.assert(this.networkSvc, "NOT_BOUND_NETWORK_SERVICE");
        for (var ctxCharacter of this.networkSvc.ctxCharacterMgr.ctxCharacterList) {
            this.display.draw(ctxCharacter.pos.x, ctxCharacter.pos.y, ctxCharacter.prtCharacter.code);
        }
        return this;
    }
}