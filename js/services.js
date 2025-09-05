class ProtoService {
    static __instance = null;

    static get() {
        if (ProtoService.__instance) {
            return ProtoService.__instance;
        } else {
            ProtoService.__instance = new ProtoService();
            return ProtoService.__instance;
        }
    }

    constructor() {
        this.tblCharacter = new CharacterProtoTable();
    }

    loadCharacterList(rawList) {
        this.tblCharacter.load(rawList);
        return this;
    }

    getCharacter(num) {
        return this.tblCharacter.getByNum(num);
    }
}

class ContextService {
    static __instance = null;

    static get() {
        if (ContextService.__instance) {
            return ContextService.__instance;
        } else {
            ContextService.__instance = new ContextService();
            return ContextService.__instance;
        }
    }

    constructor() {
        var prtSvc = ProtoService.get();

        this.prtSvc = prtSvc;
        this.evtMgr = new EventManager();
        this.ctxCharMgr = new CharacterContextManager(prtSvc);
        this.ctxMainChar = null;
    }

    loadCharacterList( { pktRoomCharList, pktMainCharId }) {
        for (var pktChar of pktRoomCharList) {
            this.ctxCharMgr.spawn(pktChar);
        }

        this.ctxMainChar = this.ctxCharMgr.findById(pktMainCharId);

        this.evtMgr.emit(ON_CHARACTER_LIST_LOADED);
        return this;
    }

}
