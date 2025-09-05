class RpgMode {
    constructor() {
        this.evtMgr = new EventManager();
        this.cfgSvc = new ConfigService();
        this.prtSvc = new ProtoService();
        this.ctxSvc = new ContextService(this.prtSvc);
        this.playerController = new PlayerController(this.evtMgr);
    }

    prepare() {
        this.playerController.bindCharacter(this.ctxSvc.ctxMainChar);
    }
}