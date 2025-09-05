class TuiRpgView extends TuiGameView {
    constructor(mode) {
        super();
        this.mode = mode;
    }

    render() {
        console.assert(this.mode, "NOT_BOUND_MODE");
        this.display.clear();
        this.mode.ctxSvc.ctxCharMgr.foreach(ctxChar => {
            this.display.draw(ctxChar.pos.x, -ctxChar.pos.y, ctxChar.getCode());
        });
    }

    _onKeyDown(event) {
        var reqCode = this.mode.cfgSvc.inpCfg.getRequestCodeByKey(event.key);
        if (reqCode) {
            this.mode.evtMgr.emit(reqCode, new ReqMove(event.key));
        }
    }
}

class GlobalRpgMode extends RpgMode {
    static __instance = null;

    static touch() {
        if (GlobalRpgMode.__instance) {
            return GlobalRpgMode.__instance;
        } else {
            GlobalRpgMode.__instance = new GlobalRpgMode();
            return GlobalRpgMode.__instance;
        }
    }

    preare() {
        super.prepare();

        var view = new TuiRpgView(this);
        this.playerController.bindView(view);
        this.view = view;
        this.view.render();
        return this;
    }
}
