document.addEventListener('DOMContentLoaded', function() {

    // --- 0. التحكم في شاشة التحميل ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 2000); // إخفاء بعد ثانيتين
    }

    // --- 1. التحكم في شريط التنقل عند التمرير ---
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. التحكم في نافذة "انضم إلينا" المنبثقة (Modal) ---
    const joinModal = document.getElementById('join-modal');
    const openModalBtns = document.querySelectorAll('.join-us-btn'); // استهداف كل أزرار الانضمام
    const closeModalBtn = document.getElementById('close-btn');

    const openModal = () => joinModal.classList.add('active');
    const closeModal = () => joinModal.classList.remove('active');

    openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
    closeModalBtn.addEventListener('click', closeModal);
    joinModal.addEventListener('click', (event) => {
        if (event.target === joinModal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeModal();
    });

    // ## الكود الجديد والصحيح ##
    const joinForm = document.getElementById('join-form');
    joinForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع التحديث التلقائي للصفحة

        const form = event.target;
        const submitButton = form.querySelector('.form-submit-btn');
        const originalButtonText = submitButton.textContent;

        // تغيير نص الزر وتعطيله لمنع الإرسال المتكرر
        submitButton.textContent = 'جاري الإرسال...';
        submitButton.disabled = true;

        // محاكاة إرسال ناجح بعد فترة قصيرة
        setTimeout(() => {
            alert('شكراً لك! تم تسجيل طلبك بنجاح.');
            closeModal();
            joinForm.reset();
            
            // إعادة الزر لحالته الطبيعية
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        }, 1500); // 1.5 ثانية
    });

    // --- 3. التحكم في التمرير الناعم للروابط ---
    const navLinks = document.querySelectorAll('.nav-link, .footer-col a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if(targetSection){
                const headerOffset = document.getElementById('main-header').offsetHeight;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 4. التحكم في خلفية الجسيمات التفاعلية (Particle Animation) ---
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    // تتبع حركة الماوس
    const mouse = {
        x: null,
        y: null,
        radius: 150
    };

    window.addEventListener('mousemove', function(event) {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    // إنشاء جسيم (Particle)
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        // رسم الجسيم
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        // تحديث حركة الجسيم وتفاعله مع الماوس
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // تفاعل مع الماوس
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouse.radius + this.size) {
                if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 5;
                }
                if (mouse.x > this.x && this.x > this.size * 10) {
                    this.x -= 5;
                }
                if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 5;
                }
                if (mouse.y > this.y && this.y > this.size * 10) {
                    this.y -= 5;
                }
            }
            // الحركة الطبيعية
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    // إنشاء مصفوفة الجسيمات
    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 3) + 1;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * .4) - .2;
            let directionY = (Math.random() * .4) - .2;
            let color = 'rgba(212, 175, 55, 0.6)'; // لون ذهبي شفاف

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // حلقة الحركة (Animation Loop)
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, innerWidth, innerHeight);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
    }
    
    // رسم خطوط بين الجسيمات القريبة
    function connect(){
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++){
            for (let b = a; b < particlesArray.length; b++){
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                if (distance < (canvas.width/7) * (canvas.height/7)){
                    opacityValue = 1 - (distance/20000);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${opacityValue})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // إعادة تهيئة عند تغيير حجم الشاشة
    window.addEventListener('resize', function(){
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        mouse.radius = 150;
        init();
    });

    // إيقاف التفاعل عند خروج الماوس من الشاشة
    window.addEventListener('mouseout', function(){
        mouse.x = undefined;
        mouse.y = undefined;
    });

    init();
    animate();

    // --- 5. التحكم في مؤشر الماوس المخصص ---
    const cursorDot = document.querySelector('.custom-cursor-dot');
    const cursorOutline = document.querySelector('.custom-cursor-outline');

    window.addEventListener('mousemove', function(e) {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    const links = document.querySelectorAll('a, button, .principle-card, .news-card, .leader-card');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            document.body.classList.add('link-hover');
        });
        link.addEventListener('mouseleave', () => {
            document.body.classList.remove('link-hover');
        });
    });
});
