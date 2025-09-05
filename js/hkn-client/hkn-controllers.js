class PlayerController {
    constructor(evtMgr) {
        this.ctxChar = null;
        this.evtMgr = evtMgr;
        this.evtMgr.addListener(REQ_MOVE_UP, this.__warpByVec2.bind(this, Vector2.UP));
        this.evtMgr.addListener(REQ_MOVE_DOWN, this.__warpByVec2.bind(this, Vector2.DOWN));
        this.evtMgr.addListener(REQ_MOVE_LEFT, this.__warpByVec2.bind(this, Vector2.LEFT));
        this.evtMgr.addListener(REQ_MOVE_RIGHT, this.__warpByVec2.bind(this, Vector2.RIGHT));
    }

    bindCharacter(ctxChar) {
        this.ctxChar = ctxChar;
    }

    bindView(view) {
        this.view = view;
    }

    __warpByVec2(dirVec2) {
        this.ctxChar.warpByVec2(dirVec2);
        this.view.render();
    }
}