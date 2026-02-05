// 장바구니 관리
const cart = {
    items: [],

    // 아이템 추가
    add(item) {
        const existingIndex = this.items.findIndex(
            i => i.menuId === item.menuId &&
                JSON.stringify(i.options) === JSON.stringify(item.options)
        );

        if (existingIndex >= 0) {
            this.items[existingIndex].quantity += item.quantity;
        } else {
            this.items.push({ ...item, cartId: Date.now() });
        }
        this.save();
    },

    // 아이템 수량 변경
    updateQuantity(cartId, delta) {
        const item = this.items.find(i => i.cartId === cartId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                this.remove(cartId);
            } else {
                this.save();
            }
        }
    },

    // 아이템 삭제
    remove(cartId) {
        this.items = this.items.filter(i => i.cartId !== cartId);
        this.save();
    },

    // 전체 삭제
    clear() {
        this.items = [];
        this.save();
    },

    // 총 개수
    getTotalCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    },

    // 총 금액
    getTotalPrice() {
        return this.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
    },

    // 로컬 스토리지 저장
    save() {
        localStorage.setItem('kioskCart', JSON.stringify(this.items));
    },

    // 로컬 스토리지 로드
    load() {
        const saved = localStorage.getItem('kioskCart');
        if (saved) {
            this.items = JSON.parse(saved);
        }
    }
};

// 초기 로드
cart.load();

// 전역으로 내보내기
window.cart = cart;
