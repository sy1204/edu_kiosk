// 메뉴 데모 데이터
const menuData = {
    categories: [
        { id: 'recommend', name: '추천메뉴', icon: 'recommend' },
        { id: 'coffee', name: '커피', icon: 'coffee' },
        { id: 'beverage', name: '음료', icon: 'local_cafe' },
        { id: 'food', name: '푸드', icon: 'restaurant' }
    ],
    
    items: {
        recommend: [
            { id: 1, name: '아메리카노', price: 4500, image: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=300&h=300&fit=crop', desc: '진한 에스프레소의 깊은 맛' },
            { id: 2, name: '카페라떼', price: 5000, image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=300&h=300&fit=crop', desc: '부드러운 우유와 커피의 조화' },
            { id: 3, name: '딸기스무디', price: 5500, image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300&h=300&fit=crop', desc: '상큼달콤한 딸기 한가득' },
            { id: 4, name: '크로와상', price: 3500, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop', desc: '바삭한 겉면, 촉촉한 속' },
            { id: 5, name: '티라미수', price: 6000, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop', desc: '진한 커피향 이탈리안 디저트' }
        ],
        coffee: [
            { id: 6, name: '아메리카노', price: 4500, image: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=300&h=300&fit=crop', desc: '진한 에스프레소의 깊은 맛' },
            { id: 7, name: '카페라떼', price: 5000, image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=300&h=300&fit=crop', desc: '부드러운 우유와 커피의 조화' },
            { id: 8, name: '바닐라라떼', price: 5500, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300&h=300&fit=crop', desc: '달콤한 바닐라 향이 가득' },
            { id: 9, name: '카푸치노', price: 5000, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=300&fit=crop', desc: '풍성한 우유거품과 커피' },
            { id: 10, name: '카라멜 마키아또', price: 5500, image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=300&h=300&fit=crop', desc: '달콤한 카라멜 드리즐' }
        ],
        beverage: [
            { id: 11, name: '딸기스무디', price: 5500, image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300&h=300&fit=crop', desc: '상큼달콤한 딸기 한가득' },
            { id: 12, name: '망고스무디', price: 5500, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=300&h=300&fit=crop', desc: '열대과일 망고의 달콤함' },
            { id: 13, name: '녹차라떼', price: 5000, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=300&h=300&fit=crop', desc: '고소한 녹차와 우유' },
            { id: 14, name: '초코라떼', price: 5000, image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=300&h=300&fit=crop', desc: '진한 초콜릿의 달콤함' },
            { id: 15, name: '유자차', price: 4500, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=300&h=300&fit=crop', desc: '상큼한 유자의 향기' }
        ],
        food: [
            { id: 16, name: '크로와상', price: 3500, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop', desc: '바삭한 겉면, 촉촉한 속' },
            { id: 17, name: '티라미수', price: 6000, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop', desc: '진한 커피향 이탈리안 디저트' },
            { id: 18, name: '치즈케이크', price: 5500, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=300&fit=crop', desc: '부드러운 크림치즈' },
            { id: 19, name: '햄치즈 샌드위치', price: 5000, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=300&fit=crop', desc: '든든한 한끼 식사' },
            { id: 20, name: '머핀', price: 3500, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300&h=300&fit=crop', desc: '촉촉한 블루베리 머핀' }
        ]
    },
    
    options: {
        temperature: [
            { id: 'hot', name: '따뜻하게 (HOT)', icon: 'local_fire_department' },
            { id: 'ice', name: '차갑게 (ICE)', icon: 'ac_unit' }
        ],
        size: [
            { id: 'regular', name: '보통 (Regular)', price: 0 },
            { id: 'large', name: '대형 (Large)', price: 500 }
        ],
        cup: [
            { id: 'store', name: '매장컵', price: 0 },
            { id: 'tumbler', name: '개인텀블러', price: -300 }
        ],
        sugar: [
            { id: '0', name: '0%' },
            { id: '50', name: '50%' },
            { id: '100', name: '100%' }
        ],
        milk: [
            { id: 'regular', name: '일반 우유', price: 0 },
            { id: 'lowfat', name: '저지방 우유', price: 0 },
            { id: 'soy', name: '두유', price: 500 }
        ]
    }
};

// 전역으로 내보내기
window.menuData = menuData;
