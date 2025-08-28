class CharacterContextManager {
    constructor(prtMgr) {
        this.prtMgr = prtMgr;
        this.ctxCharacterList = [];
    }

    spawn(pktCharacter) {
        var prtCharacter = this.prtMgr.getCharacter(pktCharacter.num);
        var ctxCharacter = new CharacterContext(prtCharacter);
        ctxCharacter.setPos(pktCharacter.pos);
        this.ctxCharacterList.push(ctxCharacter);
        return ctxCharacter;
    }
}
