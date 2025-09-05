class RpgMode {
    constructor() {
        this.evtMgr = new EventManager();
        this.cfgSvc = new ConfigService();
        this.prtSvc = new ProtoService();
        this.ctxSvc = new ContextService(this.prtSvc);
        this.playerController = new PlayerController(this.evtMgr);
        this.presenter = new RpgPresenter();
    }

    prepare() {
        this.playerController.bindCharacter(this.ctxSvc.ctxMainChar);
        this._onPrepare();
        return this;
    }

    _onPrepare() {
    }

    _bindPresenter(presenter) {
        this.presenter = presenter;
    }

    start() {
        if (this.ctxSvc.ctxPlayer.tutorailNum === 0) {
            this.presenter.showInfo(STR_HELLO_WORLD);
        }
    }
}