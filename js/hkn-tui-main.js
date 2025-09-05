class TuiRpgView extends TuiGameView {
    constructor(mode) {
        super();
        this.mode = mode;
    }

    render() {
        console.assert(this.mode, "NOT_BOUND_MODE");
        this.display.clear();
        this.mode.ctxSvc.ctxCharMgr.foreach(ctxChar => {
            this.display.draw(ctxChar.pos.x, -ctxChar.pos.y, ctxChar.getCode());
        });
    }

    _onKeyDown(event) {
        var reqCode = this.mode.cfgSvc.inpCfg.getRequestCodeByKey(event.key);
        if (reqCode) {
            this.mode.evtMgr.emit(reqCode, new ReqMove(event.key));
        }
    }
}

class TuiRpgPresenter extends RpgPresenter {
    showInfo(message) {
        this.showModal(message);
    }

    async showModal(message) {
        // 기존 모달이 있다면 제거
        const existingModal = document.getElementById('game-modal');
        if (existingModal) {
            existingModal.remove();
        }

        try {
            // HTML 템플릿 로드
            const response = await fetch('./templates/modal.html');
            const template = await response.text();
            
            // 템플릿에서 플레이스홀더 치환
            const htmlContent = template.replace('{{MESSAGE}}', message);

            // 모달 HTML 생성
            const modal = document.createElement('div');
            modal.id = 'game-modal';
            modal.innerHTML = htmlContent;

            // 모달을 body에 추가
            document.body.appendChild(modal);

            // ESC 키로 모달 닫기
            const handleKeyDown = (event) => {
                if (event.key === 'Escape') {
                    modal.remove();
                    document.removeEventListener('keydown', handleKeyDown);
                }
            };
            document.addEventListener('keydown', handleKeyDown);
        } catch (error) {
            console.error('모달 템플릿 로드 실패:', error);
            // 폴백: 간단한 alert 사용
            alert(message);
        }
    }
}

class GlobalRpgMode extends RpgMode {
    static __instance = null;

    static touch() {
        if (GlobalRpgMode.__instance) {
            return GlobalRpgMode.__instance;
        } else {
            GlobalRpgMode.__instance = new GlobalRpgMode();
            return GlobalRpgMode.__instance;
        }
    }

    constructor() {
        super();

        this.view = null;
    }

    _onPrepare() {
        var view = new TuiRpgView(this);
        this.playerController.bindView(view);
        this.view = view;
        this.view.render();

        this.presenter = new TuiRpgPresenter();
        this._bindPresenter(this.presenter);
    }
}
