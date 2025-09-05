class CharacterContext {
    constructor(prtChar) {
        this.pos = Position.ZERO;
        this.prtChar = prtChar;
    }

    setPos(pos) {
        this.pos = pos;
    }

    warpWithVec2(vec2) {
        this.pos.x += vec2.x;
        this.pos.y += vec2.y;
    }

    getCode() {
        return this.prtChar.code;
    }
}