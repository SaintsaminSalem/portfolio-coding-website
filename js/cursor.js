// ================================================================
// CUSTOM CURSOR SYSTEM
// ================================================================
class CustomCursor {
    constructor() {
        this.dot = document.getElementById('cursorDot');
        this.ring = document.getElementById('cursorRing');
        this.pos = { x: 0, y: 0 };
        this.ringPos = { x: 0, y: 0 };
        this.isVisible = false;

        if (window.innerWidth > 768) {
            this.init();
        }
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;

            if (!this.isVisible) {
                this.dot.style.opacity = '1';
                this.ring.style.opacity = '0.5';
                this.isVisible = true;
            }

            this.dot.style.transform =
                `translate(${this.pos.x - 4}px, ${this.pos.y - 4}px)`;
        });

        document.addEventListener('mousedown', () => {
            this.ring.classList.add('click');
            this.dot.style.transform =
                `translate(${this.pos.x - 4}px, ${this.pos.y - 4}px) scale(0.5)`;
        });

        document.addEventListener('mouseup', () => {
            this.ring.classList.remove('click');
            this.dot.style.transform =
                `translate(${this.pos.x - 4}px, ${this.pos.y - 4}px) scale(1)`;
        });

        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll(
            'a, button, .project-card, .other-project-card, .skill-card, input, textarea'
        );

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.ring.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.ring.classList.remove('hover');
            });
        });

        // Smooth ring following
        this.animateRing();
    }

    animateRing() {
        this.ringPos.x += (this.pos.x - this.ringPos.x) * 0.15;
        this.ringPos.y += (this.pos.y - this.ringPos.y) * 0.15;

        this.ring.style.transform =
            `translate(${this.ringPos.x - 20}px, ${this.ringPos.y - 20}px)`;

        requestAnimationFrame(() => this.animateRing());
    }
}

// Initialize
const cursor = new CustomCursor();