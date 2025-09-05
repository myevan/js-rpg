class CharacterContext {
    constructor(prtChar) {
        this.pos = Position.ZERO;
        this.prtChar = prtChar;
    }

    setPos(pos) {
        this.pos = pos;
    }

    addPos(dir) {
        this.pos.x += dir.x;
        this.pos.y += dir.y;
    }

    getCode() {
        return this.prtChar.code;
    }
}