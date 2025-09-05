class RpgMode {
    constructor() {
        this.prtSvc = new ProtoService();
        this.ctxSvc = new ContextService(this.prtSvc);
        this.playerController = new PlayerController();
    }

    prepare() {
        this.playerController.bindCharacter(this.ctxSvc.ctxMainChar);
    }
}