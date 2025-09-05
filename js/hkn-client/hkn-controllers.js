class PlayerController {
    constructor() {
        this.ctxChar = null;
    }

    bindCharacter(ctxChar) {
        this.ctxChar = ctxChar;
    }

    bindView(view) {
        this.view = view;
        this.view.evtMgr.addListener(ON_KEY_DOWN, this.__onKeyDown.bind(this));
    }

    __onKeyDown(inpVec2) {
        // UP 키 입력 벡터(0, +1) -> TUI 월드 벡터(0, -1) 반대 방향
        // DOWN 키 입력 벡터(0, -1) -> TUI 월드 벡터(0, +1) 반대 방향
        // LEFT 키 입력 벡터(-1, 0) -> TUI 월드 벡터(-1, 0) 같은 방향
        // RIGHT 키 입력 벡터(+1, 0) -> TUI 월드 벡터(+1, 0) 같은 방향
        var tuiVec2 = inpVec2.to_scale2(1, -1);
        this.ctxChar.warpWithVec2(tuiVec2);
        this.view.render();
    }
}