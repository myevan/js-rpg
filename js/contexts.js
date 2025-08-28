class CharacterContext {
    constructor(prtCharacter) {
        this.pos = Position.ZERO;
        this.prtCharacter = prtCharacter;
    }

    setPos(pos) {
        this.pos = pos;
    }
}