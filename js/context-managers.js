class CharacterContextManager {
    constructor(prtSvc) {
        this.prtSvc = prtSvc;
        this.ctxCharList = [];
        this.idToCtxChar = {};

        this.ctxMainChar = null;
    }

    spawn(pktChar) {
        // TODO: pktChar.id in this.idToCtxChar
        var prtChar = this.prtSvc.getCharacter(pktChar.num);
        var ctxChar = new CharacterContext(prtChar);
        ctxChar.setPos(pktChar.pos);
        this.ctxCharList.push(ctxChar);
        this.idToCtxChar[pktChar.id] = ctxChar;
        return ctxChar;
    }

    findById(id) {
        return this.idToCtxChar[id];
    }

    foreach(onEach) {
        for (var ctxChar of this.ctxCharList) {
            onEach(ctxChar);
        }
        return this;
    }

    move(dir) {
        if (this.ctxMainChar === null) {
            return this;
        }

        this.ctxMainChar.addPos(dir);
        return this;
    }
}
