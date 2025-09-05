class Position {
    static ZERO = new Position(0, 0, 0);

    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}

class Vector2 {
    static ZERO = new Vector2(0, 0);
    static UP = new Vector2(0, +1);
    static DOWN = new Vector2(0, -1);
    static LEFT = new Vector2(-1, 0);
    static RIGHT = new Vector2(+1, 0);

    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    to_scale2(x, y) {
        return new Vector2(this.x * x, this.y * y);
    }
}
