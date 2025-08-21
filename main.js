// Configurações globais
const CONFIG = {
    particleCount: 50,
    animationSpeed: 0.02,
    scrollThreshold: 0.1,
    parallaxSpeed: 0.5
};

// Classe para gerenciar animações de scroll
class ScrollAnimations {
    constructor() {
        this.elements = [];
        this.init();
    }

    init() {
        this.setupObserver();
        this.bindEvents();
        this.createParticles();
        this.initParallax();
    }

    setupObserver() {
        const options = {
            threshold: CONFIG.scrollThreshold,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.animateCounters(entry.target);
                }
            });
        }, options);

        // Observar elementos com classes de animação
        document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-in').forEach(el => {
            this.observer.observe(el);
        });
    }

    bindEvents() {
        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('resize', this.handleResize.bind(this));
        
        // Smooth scroll para links internos
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', this.smoothScroll.bind(this));
        });
    }

    handleScroll() {
        this.updateHeader();
        this.updateParallax();
        this.updateParticles();
        this.updateProgressIndicators();
    }

    handleResize() {
        this.updateParticles();
    }

    smoothScroll(e) {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    updateHeader() {
        const header = document.querySelector('.header');
        const scrolled = window.scrollY > 100;
        
        header.classList.toggle('scrolled', scrolled);
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || CONFIG.parallaxSpeed;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    updateParticles() {
        const particles = document.querySelectorAll('.particle');
        const scrolled = window.pageYOffset;
        
        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const yPos = scrolled * speed;
            particle.style.transform = `translateY(${yPos}px)`;
        });
    }

    updateProgressIndicators() {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                this.updateActiveNavLink(section.id);
            }
        });
    }

    updateActiveNavLink(activeId) {
        document.querySelectorAll('.nav__link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${activeId}`) {
                link.classList.add('active');
            }
        });
    }

    animateCounters(element) {
        const counters = element.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = Math.floor(current).toLocaleString();
            }, 16);
        });
    }

    createParticles() {
        const particleContainer = document.getElementById('particles');
        if (!particleContainer) return;
        
        for (let i = 0; i < CONFIG.particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
            particleContainer.appendChild(particle);
        }
    }

    initParallax() {
        // Adicionar classe parallax aos elementos de fundo
        document.querySelectorAll('.hero__shapes, .floating-elements').forEach(el => {
            el.classList.add('parallax');
            el.dataset.speed = '0.3';
        });
    }
}

// Classe para efeitos 3D avançados
class Advanced3DEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupMouseTracking();
        this.setupCardEffects();
        this.setupButtonEffects();
        this.setupImageEffects();
        this.setupTiltEffects();
    }

    setupMouseTracking() {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            this.updateFloatingElements(mouseX, mouseY);
            this.updateParallaxElements(mouseX, mouseY);
        });
    }

    updateFloatingElements(mouseX, mouseY) {
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.02;
            const x = (mouseX - 0.5) * speed * 100;
            const y = (mouseY - 0.5) * speed * 100;
            
            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    updateParallaxElements(mouseX, mouseY) {
        const parallaxElements = document.querySelectorAll('.hero__visual, .mission__visual');
        
        parallaxElements.forEach(element => {
            const x = (mouseX - 0.5) * 20;
            const y = (mouseY - 0.5) * 20;
            
            element.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
        });
    }

    setupCardEffects() {
        const cards = document.querySelectorAll('.step, .tech-card, .impact__stat, .benefit');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.addGlowEffect(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.removeGlowEffect(card);
            });
            
            card.addEventListener('mousemove', (e) => {
                this.updateCardTilt(card, e);
            });
        });
    }

    addGlowEffect(element) {
        element.classList.add('glow');
    }

    removeGlowEffect(element) {
        element.classList.remove('glow');
    }

    updateCardTilt(card, e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -10;
        const rotateY = (x - centerX) / centerX * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    }

    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.createRippleEffect(button);
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = '';
            });
        });
    }

    createRippleEffect(button) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.marginLeft = '-50px';
        ripple.style.marginTop = '-50px';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    setupImageEffects() {
        const images = document.querySelectorAll('.hero__image, .card-3d__image, .image-card img');
        
        images.forEach(image => {
            image.addEventListener('mouseenter', () => {
                image.style.transform = 'scale(1.1) rotate(2deg)';
                image.style.filter = 'brightness(1.1) contrast(1.1)';
            });
            
            image.addEventListener('mouseleave', () => {
                image.style.transform = '';
                image.style.filter = '';
            });
        });
    }

    setupTiltEffects() {
        const tiltElements = document.querySelectorAll('.mission__card, .about__image-stack');
        
        tiltElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / centerY * -15;
                const rotateY = (x - centerX) / centerX * 15;
                
                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
            });
        });
    }
}

// Classe para efeitos de energia
class EnergyEffects {
    constructor() {
        this.init();
    }

    init() {
        this.createEnergyFlow();
        this.setupGlowAnimations();
        this.createLightningEffect();
    }

    createEnergyFlow() {
        const flowContainers = document.querySelectorAll('.energy-flow');
        
        flowContainers.forEach(container => {
            setInterval(() => {
                this.addEnergyParticle(container);
            }, 1000);
        });
    }

    addEnergyParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'energy-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 3000);
    }

    setupGlowAnimations() {
        const glowElements = document.querySelectorAll('.step__icon, .logo__icon');
        
        glowElements.forEach(element => {
            setInterval(() => {
                element.style.textShadow = `0 0 ${Math.random() * 20 + 10}px #ff6b35`;
            }, 2000);
        });
    }

    createLightningEffect() {
        const lightningContainer = document.querySelector('.hero__background');
        if (!lightningContainer) return;
        
        setInterval(() => {
            const lightning = document.createElement('div');
            lightning.style.position = 'absolute';
            lightning.style.width = '2px';
            lightning.style.height = '100vh';
            lightning.style.background = 'linear-gradient(to bottom, transparent, #ff6b35, transparent)';
            lightning.style.left = Math.random() * 100 + '%';
            lightning.style.top = '0';
            lightning.style.opacity = '0';
            lightning.style.animation = 'lightning 0.3s ease-in-out';
            
            lightningContainer.appendChild(lightning);
            
            setTimeout(() => {
                lightning.remove();
            }, 300);
        }, 10000);
    }
}

// Classe para navegação móvel
class MobileNavigation {
    constructor() {
        this.isOpen = false;
        this.init();
    }

    init() {
        const toggle = document.getElementById('nav-toggle');
        const nav = document.querySelector('.nav');
        
        if (toggle && nav) {
            toggle.addEventListener('click', () => {
                this.toggleNav(toggle, nav);
            });
            
            // Fechar menu ao clicar em um link
            document.querySelectorAll('.nav__link').forEach(link => {
                link.addEventListener('click', () => {
                    if (this.isOpen) {
                        this.toggleNav(toggle, nav);
                    }
                });
            });
        }
    }

    toggleNav(toggle, nav) {
        this.isOpen = !this.isOpen;
        toggle.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('nav-open');
    }
}

// Classe para formulários
class FormHandler {
    constructor() {
        this.init();
    }

    init() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', this.handleSubmit.bind(this));
        });
        
        // Validação em tempo real
        const inputs = document.querySelectorAll('.form__input');
        inputs.forEach(input => {
            input.addEventListener('blur', this.validateInput.bind(this));
            input.addEventListener('input', this.clearErrors.bind(this));
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        
        // Simular envio
        this.showLoading(form);
        
        setTimeout(() => {
            this.showSuccess(form);
        }, 2000);
    }

    validateInput(e) {
        const input = e.target;
        const value = input.value.trim();
        
        if (input.hasAttribute('required') && !value) {
            this.showError(input, 'Este campo é obrigatório');
            return false;
        }
        
        if (input.type === 'email' && value && !this.isValidEmail(value)) {
            this.showError(input, 'Email inválido');
            return false;
        }
        
        this.clearErrors(e);
        return true;
    }

    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    showError(input, message) {
        this.clearErrors({ target: input });
        
        const error = document.createElement('div');
        error.className = 'form__error';
        error.textContent = message;
        error.style.color = '#ff6b35';
        error.style.fontSize = '0.875rem';
        error.style.marginTop = '0.25rem';
        
        input.parentNode.appendChild(error);
        input.style.borderColor = '#ff6b35';
    }

    clearErrors(e) {
        const input = e.target;
        const error = input.parentNode.querySelector('.form__error');
        
        if (error) {
            error.remove();
        }
        
        input.style.borderColor = '';
    }

    showLoading(form) {
        const button = form.querySelector('.form__button');
        const originalText = button.textContent;
        
        button.textContent = 'Enviando...';
        button.disabled = true;
        button.style.opacity = '0.7';
        
        button.dataset.originalText = originalText;
    }

    showSuccess(form) {
        const button = form.querySelector('.form__button');
        
        button.textContent = 'Enviado com sucesso!';
        button.style.background = '#4ade80';
        
        setTimeout(() => {
            button.textContent = button.dataset.originalText;
            button.disabled = false;
            button.style.opacity = '';
            button.style.background = '';
            form.reset();
        }, 3000);
    }
}

// Classe para performance
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.lazyLoadImages();
        this.preloadCriticalResources();
        this.optimizeAnimations();
    }

    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    preloadCriticalResources() {
        const criticalImages = [
            'assets/image/familia_painel.jpg',
            'assets/image/painel_solar.jpg'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    optimizeAnimations() {
        // Reduzir animações em dispositivos com baixa performance
        if (navigator.hardwareConcurrency < 4) {
            document.body.classList.add('reduced-motion');
        }
        
        // Pausar animações quando a aba não está ativa
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.classList.add('paused-animations');
            } else {
                document.body.classList.remove('paused-animations');
            }
        });
    }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas as classes
    new ScrollAnimations();
    new Advanced3DEffects();
    new EnergyEffects();
    new MobileNavigation();
    new FormHandler();
    new PerformanceOptimizer();
    
    // Adicionar classes de animação aos elementos
    setTimeout(() => {
        document.querySelectorAll('.mission__text, .technology__text, .about__text, .contact__info').forEach(el => {
            el.classList.add('fade-in');
        });
        
        document.querySelectorAll('.mission__visual, .technology__visual, .about__visual, .contact__form').forEach(el => {
            el.classList.add('slide-right');
        });
        
        document.querySelectorAll('.step, .tech-card, .impact__stat').forEach(el => {
            el.classList.add('scale-in');
        });
    }, 100);
    
    // Efeito de loading inicial
    document.body.classList.add('loaded');
});

// Adicionar estilos CSS para animações via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes lightning {
        0%, 100% { opacity: 0; }
        50% { opacity: 1; }
    }
    
    .loaded {
        opacity: 1;
        transition: opacity 0.5s ease;
    }
    
    .nav.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(45, 45, 45, 0.98);
        backdrop-filter: blur(20px);
        padding: 1rem;
        border-radius: 0 0 15px 15px;
    }
    
    .nav.active .nav__list {
        flex-direction: column;
        gap: 1rem;
    }
    
    .nav__toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav__toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav__toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .reduced-motion * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    .paused-animations * {
        animation-play-state: paused !important;
    }
    
    @media (max-width: 768px) {
        .nav {
            display: none;
        }
    }
`;

document.head.appendChild(style);

// Adicionar meta tag para viewport se não existir
if (!document.querySelector('meta[name="viewport"]')) {
    const viewport = document.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1.0';
    document.head.appendChild(viewport);
}

// Service Worker para cache (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

