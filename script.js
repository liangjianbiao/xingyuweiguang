document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initCarousel();
    initQuickEntry();
    initTreehole();
    loadDailyQuote();
});

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.page-section');
    const entryCards = document.querySelectorAll('.entry-card');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    entryCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetId = this.dataset.target;
            
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector(`.nav-item[href="#${targetId}"]`)?.classList.add('active');
            
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetId)?.classList.add('active');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i]?.classList.remove('active');
        });
        
        slides[index]?.classList.add('active');
        dots[index]?.classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });

    startAutoPlay();
}

function initQuickEntry() {
    const testCards = document.querySelectorAll('.test-card');
    
    testCards.forEach(card => {
        card.addEventListener('click', function() {
            const testType = this.dataset.test;
            const testName = this.querySelector('h4').textContent;
            alert(`即将开始：${testName}\n\n功能开发中，敬请期待~ 🌸`);
        });
    });
}

function initTreehole() {
    const postBtn = document.getElementById('btn-post');
    const postContent = document.getElementById('post-content');
    const postsList = document.getElementById('posts-list');

    postBtn?.addEventListener('click', function() {
        const content = postContent.value.trim();
        
        if (!content) {
            alert('请写下你的心事再发布哦~ 💭');
            return;
        }
        
        if (content.length < 10) {
            alert('心事太短了，多写一点吧，我们在这里等你~ 💕');
            return;
        }
        
        const newPost = document.createElement('div');
        newPost.className = 'post-card';
        
        const randomNum = Math.floor(Math.random() * 9000) + 1000;
        const now = new Date();
        const timeStr = '刚刚';
        
        newPost.innerHTML = `
            <div class="post-header">
                <span class="post-author">匿名星友 #${randomNum}</span>
                <span class="post-time">${timeStr}</span>
            </div>
            <div class="post-content">${escapeHtml(content)}</div>
            <div class="post-actions">
                <button class="btn-like">💗 0</button>
                <button class="btn-reply">💬 回复</button>
            </div>
            <div class="post-replies"></div>
        `;
        
        postsList.insertBefore(newPost, postsList.firstChild);
        postContent.value = '';
        
        newPost.querySelector('.btn-like')?.addEventListener('click', function() {
            const count = parseInt(this.textContent.match(/\d+/)[0]);
            this.textContent = `💗 ${count + 1}`;
        });
        
        alert('发布成功！感谢你的分享~ 🌸\n愿你的心事能被温柔以待。');
    });

    document.querySelectorAll('.btn-like').forEach(btn => {
        btn.addEventListener('click', function() {
            const match = this.textContent.match(/\d+/);
            if (match) {
                const count = parseInt(match[0]);
                this.textContent = `💗 ${count + 1}`;
            }
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function loadDailyQuote() {
    const quotes = [
        '"你不必很厉害才开始，你开始了才很厉害 💫"',
        '"慢也好，步子小也好，是在往前走就好 🌸"',
        '"今天的不开心就止于此吧，明天依旧光芒万丈哦 ✨"',
        '"好好生活，慢慢相遇，该来的都在路上 💕"',
        '"愿你野蛮生长，最终成为自己的月亮 🌙"',
        '"温柔半两，从容一生；心有山海，静而不争 🌿"',
        '"把平凡的日子过成诗，在普通的生活里发光 ✧"',
        '"你已经做得很好了，我知道的 🌷"',
        '"宇宙山河浪漫，生活点滴温暖，都值得你向前 💖"',
        '"生活总会有希望，寒冬酷暑总有春光 🌈"'
    ];
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteElement = document.getElementById('daily-quote');
    if (quoteElement) {
        quoteElement.textContent = randomQuote;
    }
}

document.getElementById('btn-login')?.addEventListener('click', function() {
    alert('登录功能开发中，敬请期待~ 🌸');
});