class ProtoService {
    static __instance = null;

    static getInstance() {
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

class NetworkService {
    static __instance = null;

    static getInstance() {
        if (NetworkService.__instance) {
            return NetworkService.__instance;
        } else {
            NetworkService.__instance = new NetworkService();
            return NetworkService.__instance;
        }
    }

    constructor() {
        var prtSvc = ProtoService.getInstance();

        this.prtSvc = prtSvc;
        this.evtMgr = new EventManager();
        this.ctxCharacterMgr = new CharacterContextManager(prtSvc);
    }

    loadCharacterList(rawList) {
        for (var raw of rawList) {
            var pktCharacter = new CharacterPacket(raw);
            this.ctxCharacterMgr.spawn(pktCharacter);
        }

        this.evtMgr.emit(ON_CHARACTER_LIST_LOADED);
        return this;
    }
}
