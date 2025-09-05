class CharacterProtoTable {
    constructor() {
        this.prtList = [];
        this.numToPrt = {};
    }

    load(rawList) {
        for (var raw of rawList) {
            this.prtList.push(new CharacterProto(raw));
        }

        for (var prt of this.prtList) {
            this.numToPrt[prt.num] = prt;
        }
    }

    getByNum(num) {
        return this.numToPrt[num];
    }
}
