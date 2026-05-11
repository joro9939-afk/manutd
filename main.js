// —————————————————————————————————————————————————————————————————————————————————————
// FIREBASE CONFIGURATION (사용자님이 발급받은 실제 키로 교체해 주세요)
// —————————————————————————————————————————————————————————————————————————————————————
const firebaseConfig = {
    apiKey: "AIzaSyD6FAqThXK4MrjNoLNaTiv3jw1jioBkLlI",
    authDomain: "manutd-52955.firebaseapp.com",
    projectId: "manutd-52955",
    storageBucket: "manutd-52955.firebasestorage.app",
    messagingSenderId: "1024393408986",
    appId: "1:1024393408986:web:2f4e1bcab22354fa9810e3"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    const boardList = document.getElementById('boardList');
    const btnPost = document.getElementById('btnPost');

    // 실시간 데이터 감시 (Snapshot)
    db.collection("messages").orderBy("timestamp", "desc").onSnapshot((snapshot) => {
        boardList.innerHTML = '';
        if (snapshot.empty) {
            boardList.innerHTML = '<div class="board-loading">아직 게시글이 없습니다. 첫 의견을 남겨보세요!</div>';
            return;
        }
        snapshot.forEach((doc) => {
            const data = doc.data();
            const date = data.timestamp ? new Date(data.timestamp.seconds * 1000).toLocaleString() : '방금 전';
            
            const item = document.createElement('div');
            item.className = 'board-item';
            item.innerHTML = `
                <div class="board-item-header">
                    <span class="board-item-name">${data.name}</span>
                    <span class="board-item-date">${date}</span>
                </div>
                <div class="board-item-content">${data.content}</div>
            `;
            boardList.appendChild(item);
        });
    });

    // 게시글 등록
    btnPost.addEventListener('click', async () => {
        const name = document.getElementById('boardName').value;
        const content = document.getElementById('boardContent').value;

        if (!name || !content) {
            alert('성함과 내용을 모두 입력해주세요.');
            return;
        }

        try {
            await db.collection("messages").add({
                name: name,
                content: content,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });
            document.getElementById('boardName').value = '';
            document.getElementById('boardContent').value = '';
        } catch (error) {
            console.error("Error adding document: ", error);
            alert('게시글 등록 중 오류가 발생했습니다. Firebase 설정을 확인해주세요.');
        }
    });
}

// —————————————————————————————————————————————————————————————————————————————————————
// Header element
const header = document.getElementById('header');

// TOP Button & FAB Logic
const topBtn = document.getElementById('topBtn');
const fab = document.querySelector('.fab');

window.addEventListener('scroll', () => {
    // Header scroll background
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // TOP button visibility
    if (window.scrollY > 500) {
        topBtn.classList.add('visible');
    } else {
        topBtn.classList.remove('visible');
    }
});

topBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

fab.addEventListener('click', () => {
    alert('더 많은 메뉴와 도구를 준비 중입니다.');
});

// Mobile Menu Toggle
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    burger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.classList.toggle('menu-open');
}

if (burger) {
    burger.addEventListener('click', toggleMenu);
}

if (overlay) {
    overlay.addEventListener('click', toggleMenu);
}

// Close menu when clicking links
document.querySelectorAll('#mobileNav a').forEach(link => {
    link.addEventListener('click', () => {
        if (mobileNav.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// Smooth scroll for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== "#") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Hero Slider logic
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}

// Simple Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Select sections to animate
document.querySelectorAll('section').forEach(section => {
    if (!section.classList.contains('hero')) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(section);
    }
});

// Business & News Modal Logic
const modal = document.getElementById('businessModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeModal = document.querySelector('.close-modal');

function openModal(title, detail, imgSrc = null) {
    modalTitle.innerText = title;
    modalDesc.innerText = detail;
    if (imgSrc) {
        modalImg.style.display = 'block';
        modalImg.src = imgSrc;
    } else {
        modalImg.style.display = 'none';
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.business-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const detail = card.getAttribute('data-detail');
        const imgSrc = card.querySelector('img').src;
        openModal(title, detail, imgSrc);
    });
});

document.querySelectorAll('.news-item').forEach(item => {
    item.addEventListener('click', () => {
        const title = item.getAttribute('data-title');
        const content = item.getAttribute('data-content');
        openModal(title, content);
    });
});

// Careers Logic
document.getElementById('btnIdeals')?.addEventListener('click', () => {
    alert('대한전선의 인재상은 "전문성, 도전정신, 소통과 협력"입니다.');
});

document.getElementById('btnNotice')?.addEventListener('click', () => {
    alert('현재 진행 중인 채용 공고가 없습니다. 인재 풀 등록이 가능합니다.');
});

function closeBusinessModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

if (closeModal) {
    closeModal.addEventListener('click', closeBusinessModal);
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBusinessModal();
        }
    });
}
