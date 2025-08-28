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
        console.log("ROT.Display creating");

        var display = new ROT.Display();
        var container = display.getContainer();
        document.body.appendChild(container);
        this.display = display;

        this.networkSvc = null;
    }

    bindNetworkService(networkSvc) {
        this.networkSvc = networkSvc;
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