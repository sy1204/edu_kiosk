// 주문 관리
const orderManager = {
    orders: [],
    nextOrderNumber: 101,

    // 주문 생성
    create(cartItems, dineOption, paymentMethod) {
        const order = {
            id: Date.now(),
            number: this.nextOrderNumber++,
            items: [...cartItems],
            dineOption: dineOption, // 'dineIn' | 'takeOut'
            paymentMethod: paymentMethod,
            totalPrice: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'pending', // pending | preparing | completed
            createdAt: new Date()
        };

        this.orders.unshift(order);
        this.save();
        return order;
    },

    // 상태 변경
    updateStatus(orderId, status) {
        const order = this.orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            this.save();
        }
    },

    // 대기 중 주문 수
    getPendingCount() {
        return this.orders.filter(o => o.status === 'pending').length;
    },

    // 진행 중 주문 수
    getPreparingCount() {
        return this.orders.filter(o => o.status === 'preparing').length;
    },

    // 완료 주문 수
    getCompletedCount() {
        return this.orders.filter(o => o.status === 'completed').length;
    },

    // 활성 주문 (pending + preparing)
    getActiveOrders() {
        return this.orders.filter(o => o.status !== 'completed');
    },

    // 로컬 스토리지 저장
    save() {
        localStorage.setItem('kioskOrders', JSON.stringify({
            orders: this.orders,
            nextOrderNumber: this.nextOrderNumber
        }));
    },

    // 로컬 스토리지 로드
    load() {
        const saved = localStorage.getItem('kioskOrders');
        if (saved) {
            const data = JSON.parse(saved);
            this.orders = data.orders || [];
            this.nextOrderNumber = data.nextOrderNumber || 101;
        }
    }
};

// 초기 로드
orderManager.load();

// 전역으로 내보내기
window.orderManager = orderManager;
