class ConfigService {
    constructor() {
        this.inpCfg = new InputConfig();
    }

    bindKeyConfigList(keyCfgList) {
        for (var keyCfg of keyCfgList) {
            this.inpCfg.keyToReqCode[keyCfg.key] = keyCfg.reqCode;
        }
        return this;
    }
}

class ProtoService {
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
    constructor(prtSvc) {
        this.prtSvc = prtSvc;
        this.evtMgr = new EventManager();
        this.ctxPlayer = new PlayerContext();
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
