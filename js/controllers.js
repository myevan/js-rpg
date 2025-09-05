class PlayerController {
    constructor() {
        this.ctxChar = null;
    }

    bindCharacter(ctxChar) {
        this.ctxChar = ctxChar;
    }

    onKeyDown(event) {
        switch(event.key) {
            case 'ArrowUp':
                this.ctxChar.addPos({x: 0, y: -1});
                break;
            case 'ArrowDown':
                this.ctxChar.addPos({x: 0, y: +1});
                break;
            case 'ArrowLeft':
                this.ctxChar.addPos({x: -1, y: 0});
                break;
            case 'ArrowRight':
                this.ctxChar.addPos({x: +1, y: 0});
                break;
        }
    }
}