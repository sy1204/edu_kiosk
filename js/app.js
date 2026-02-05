const app = {
    // 현재 페이지
    currentPage: null,

    // 초기화
    init() {
        // 라우터 초기화
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute();

        // 장바구니 바 업데이트
        this.updateCartBar();
    },

    // 라우팅 처리
    async handleRoute() {
        const hash = window.location.hash.slice(1) || 'main'; // 기본값 main
        const path = hash.split('?')[0];

        // 페이지 로드
        await this.loadPage(path);
        this.currentPage = path;
    },

    // 페이지 로드 및 렌더링
    async loadPage(pageName) {
        const appContainer = document.getElementById('app');

        // 로딩 표시 (선택사항)
        // appContainer.innerHTML = '<div class="loading"></div>';

        try {
            const response = await fetch(`pages/${pageName}.html`);
            if (!response.ok) throw new Error(`Page not found: ${pageName}`);

            const html = await response.text();

            // 페이지 전환 애니메이션용
            // const oldContent = appContainer.firstElementChild;
            // if (oldContent) {
            //     oldContent.classList.add('page-exit');
            //     // setTimeout... 
            // }

            appContainer.innerHTML = html;

            // 스크립트 태그 재실행
            const scripts = appContainer.querySelectorAll('script');
            scripts.forEach(oldScript => {
                const newScript = document.createElement('script');
                Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
                newScript.appendChild(document.createTextNode(oldScript.innerHTML));
                oldScript.parentNode.replaceChild(newScript, oldScript);
            });

            // 페이지별 스크립트 실행 (스크립트 로드 대기)
            setTimeout(() => {
                this.initPageScript(pageName);
            }, 50);

            // 장바구니 바 표시 여부
            this.toggleCartBar(pageName);

        } catch (error) {
            console.error('Failed to load page:', error);
            appContainer.innerHTML = '<div class="p-8 text-center">페이지를 불러올 수 없습니다.</div>';
        }
    },

    // 페이지별 초기화 로직
    initPageScript(pageName) {
        switch (pageName) {
            case 'main':
                document.getElementById('start-btn')?.addEventListener('click', () => {
                    window.location.hash = 'dine-option';
                });
                break;

            case 'dine-option':
                document.querySelectorAll('.dine-option-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const type = e.currentTarget.dataset.type;
                        localStorage.setItem('kiosk_dine_option', type);
                        window.location.hash = 'menu';
                    });
                });
                break;

            case 'menu':
                if (window.initMenuPage) window.initMenuPage();
                break;

            case 'menu-detail':
                if (window.initMenuDetail) window.initMenuDetail();
                break;

            case 'cart':
                if (window.initCartPage) window.initCartPage();
                break;

            case 'payment':
                // 초기화 로직 없음
                break;

            case 'payment-process':
                if (window.initPaymentProcess) window.initPaymentProcess();
                break;

            case 'complete':
                // HTML 내 스크립트 자동 실행됨
                break;

            case 'seller':
                if (window.initSellerPage) window.initSellerPage();
                break;
        }
    },

    // 장바구니 바 표시 제어
    toggleCartBar(pageName) {
        const showCartBar = ['menu'].includes(pageName);
        const cartBar = document.getElementById('cart-bar');

        if (showCartBar) {
            if (!cartBar) {
                // 장바구니 바가 없으면 생성
                this.renderCartBar();
            } else {
                cartBar.classList.remove('hidden');
            }
            this.updateCartBar();
        } else {
            if (cartBar) cartBar.classList.add('hidden');
        }
    },

    // 장바구니 바 렌더링
    renderCartBar() {
        const existingBar = document.getElementById('cart-bar');
        if (existingBar) return;

        const barHtml = `
            <div id="cart-bar" class="cart-bar transition-transform transform translate-y-full">
                <div class="flex justify-between items-center mb-4">
                    <span class="text-slate-600 font-bold">
                        총 <span id="cart-count" class="text-primary text-xl">0</span>개
                    </span>
                    <span id="cart-total" class="text-2xl font-black text-slate-800">0원</span>
                </div>
                <div class="flex gap-3">
                    <button id="cart-cancel-all" class="flex-1 py-4 bg-slate-100 rounded-xl font-bold text-slate-500">
                        전체취소
                    </button>
                    <button onclick="window.location.hash='cart'" class="flex-[2] py-4 bg-primary text-white rounded-xl font-black text-xl shadow-lg shadow-orange-200">
                        결제하기
                    </button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', barHtml);

        // 애니메이션 효과
        setTimeout(() => {
            document.getElementById('cart-bar').classList.remove('translate-y-full');
        }, 100);

        // 전체 취소 이벤트
        document.getElementById('cart-cancel-all')?.addEventListener('click', () => {
            if (confirm('장바구니를 비우시겠습니까?')) {
                cart.clear();
                this.updateCartBar();
                // 메뉴판 리셋 필요 시 호출
            }
        });
    },

    // 장바구니 상태 업데이트
    updateCartBar() {
        const cartBar = document.getElementById('cart-bar');
        if (!cartBar || cartBar.classList.contains('hidden')) return;

        const count = cart.getTotalCount();
        const total = cart.getTotalPrice();

        const countEl = document.getElementById('cart-count');
        const totalEl = document.getElementById('cart-total');

        if (countEl) countEl.textContent = count;
        if (totalEl) totalEl.textContent = total.toLocaleString() + '원';

        // 0개일 때 숨기거나 비활성화 처리 등 가능
        if (count > 0) {
            cartBar.classList.remove('translate-y-full');
        } else {
            cartBar.classList.add('translate-y-full');
        }
    }
};

// 앱 시작
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
