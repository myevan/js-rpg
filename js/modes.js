class GameMode {
    constructor(prtSvc, ctxSvc, inpSvc) {
        this.prtSvc = prtSvc;
        this.ctxSvc = ctxSvc;
        this.inpSvc = inpSvc;
        this.mainView = null;
        this.playerController = null;

    }

    onViewBound(view) {
        this.mainView = view;
        this.playerController = new PlayerController();
        this.playerController.bindCharacter(this.ctxSvc.ctxMainChar);
        this._invalidate();
    }

    _invalidate() {
        this.mainView.invalidate();
    }

    onKeyDown(event) {
        this.playerController.onKeyDown(event);
        this._invalidate();
    }

}