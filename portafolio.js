document.addEventListener("DOMContentLoaded", () => {
    
    document.querySelectorAll('.wrapper').forEach(wrapper => {
        const img = wrapper.querySelector('img');
        
        if (img) {
            wrapper.style.overflow = 'hidden';
            img.style.transition = 'transform 0.4s ease, filter 0.4s ease';

            wrapper.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.08)';
                img.style.filter = 'brightness(1.1)';
            });

            wrapper.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
                img.style.filter = 'brightness(1)';
            });
        }
    });

    // Funcionalidad de Copiar Correo
    const copyBtn = document.getElementById("btn-copy-email");
    const emailText = document.getElementById("email-text");

    if (copyBtn && emailText) {
        copyBtn.addEventListener("click", () => {
            const textToCopy = emailText.innerText.trim();
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalIcon = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fa-solid fa-check text-success"></i>';
                copyBtn.title = "¡Copiado!";
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalIcon;
                    copyBtn.title = "Copiar correo";
                }, 2000);
            }).catch(err => {
                console.error("Error al copiar al portapapeles:", err);
            });
        });
    }

    // Resaltado de Navegación Activa (Active Nav Link) según el Scroll
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("#sidebar nav ul li a");

    const activeNavOnScroll = () => {
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };


    window.addEventListener("scroll", activeNavOnScroll);

    // Manejo interactivo del Formulario con Formspree
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");
    const btnSubmit = document.getElementById("btn-submit");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const originalBtnText = btnSubmit.innerHTML;

            // Cambiar estado del botón
            btnSubmit.disabled = true;
            btnSubmit.innerHTML = 'ENVIANDO... <i class="fa-solid fa-spinner fa-spin"></i>';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formFeedback.style.display = "block";
                    formFeedback.className = "mt-3 text-success fw-bold";
                    formFeedback.innerText = "¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.";
                    contactForm.reset();
                } else {
                    throw new Error("Falló la respuesta del servidor");
                }
            } catch (error) {
                formFeedback.style.display = "block";
                formFeedback.className = "mt-3 text-danger fw-bold";
                formFeedback.innerText = "Hubo un problema al enviar el mensaje. Inténtalo de nuevo.";
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = originalBtnText;

                setTimeout(() => {
                    formFeedback.style.display = "none";
                }, 5000);
            }
        });
    }

    // Efecto Typewriter para el subtítulo del Hero
    const subtitle = document.querySelector('header p, .hero-tag, h5'); 
    
    if (subtitle) {
        const roles = [
            'DESARROLLADORA SOFTWARE • FULLSTACK JR.',
            'JAVA FULL STACK DEVELOPER',
            'ORGANIZATIONAL PSYCHOLOGY & TECH LEAD IN TRAINING'
        ];
        
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                subtitle.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                subtitle.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2000; // Pausa cuando termina de escribir
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 500;
            }
            setTimeout(typeEffect, typeSpeed);
        }

        typeEffect();
    }

    // Inyectar la estructura del Modal de Bootstrap en el body
    const modalHTML = `
        <div id="cert-modal" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content text-white border-0 shadow-lg" style="border-radius: 15px; overflow: hidden; background-color: #1b1726 !important;">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title h6 text-uppercase fw-bold opacity-75" id="certModalTitle"></h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body text-center p-4">
                        <img id="certModalImg" src="" class="img-fluid rounded shadow" alt="Certificado ampliación">
                    </div>
                </div>
            </div>
        </div>`;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Inicializar el Modal de Bootstrap 5
    const certModalElement = document.getElementById('cert-modal');
    const certModal = new bootstrap.Modal(certModalElement);
    const modalImg = document.getElementById('certModalImg');
    const modalTitle = document.getElementById('certModalTitle');

    // Asignar el evento CLICK ÚNICAMENTE al enlace ".cert-link" ("Ver certificado ↗")
    document.querySelectorAll('.cert-link').forEach(link => {
        link.addEventListener('click', (e) => {
            // Detener el comportamiento por defecto de abrir la imagen en otra pestaña
            e.preventDefault();

            // Buscar la tarjeta contenedora (.cert-card) para obtener el título y la imagen correspondiente
            const card = link.closest('.cert-card');
            const img = card ? card.querySelector('.cert-img') : null;
            const title = card ? card.querySelector('.cert-title') : null;

            if (img && title) {
                modalImg.src = img.src;
                modalTitle.textContent = title.textContent;
                certModal.show();
            }
        });
    });

    // Filtrado de certificados por tag/categoría
    const certsBlock = document.querySelector('.edu-block:last-child .edu-section-subtitle');

    if (certsBlock) {
        // Insertar botones de filtro debajo del subtítulo "CERTIFICADOS"
        const filterBtnsHTML = `
            <div class="d-flex gap-2 mb-4 flex-wrap" id="cert-filters">
                <button class="btn soft-tag-transparent active border-0 px-3 py-1 btn-sm" data-filter="all">Todos</button>
                <button class="btn soft-tag-transparent border-0 px-3 py-1 btn-sm" data-filter="java">Java</button>
                <button class="btn soft-tag-transparent border-0 px-3 py-1 btn-sm" data-filter="ia">Inteligencia Artificial</button>
            </div>
        `;
        certsBlock.insertAdjacentHTML('afterend', filterBtnsHTML);

        // Asignar filtros
        document.querySelectorAll('#cert-filters button').forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                document.querySelectorAll('.cert-card').forEach(card => {
                    const title = card.querySelector('.cert-title').textContent.toLowerCase();
                    
                    if (filter === 'all') {
                        card.style.display = 'flex';
                    } else if (filter === 'java' && title.includes('java')) {
                        card.style.display = 'flex';
                    } else if (filter === 'ia' && (title.includes('ia') || title.includes('prompting') || title.includes('machine learning'))) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Animación escalonada al entrar a la sección Skills
    const listItems = document.querySelectorAll('#four .list-group-item');

    listItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-15px)';
        item.style.transition = 'all 0.4s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.list-group-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 80);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('#four .card').forEach(card => observer.observe(card));

    // Tooltips para Soft Skills
    const softSkillDetails = {
        'PENSAMIENTO ESTRATÉGICO': 'Planificación de arquitectura de software y alineación con objetivos.',
        'ACTITUD DE SERVICIO': 'Enfoque en crear soluciones que resuelvan necesidades reales de los usuarios.',
        'MENTALIDAD DE CRECIMIENTO': 'Aprendizaje continuo e integración rápida de nuevas tecnologías.',
        'ORIENTACIÓN AL DETALLE': 'Escribir código limpio, mantenible y pruebas funcionales exhaustivas.',
        'RESPONSABILIDAD PERSONAL': 'Compromiso total con entregables en tiempo y forma.',
        'ÉTICA DE TRABAJO': 'Colaboración transparente y estándares altos en cada proyecto.'
    };

    document.querySelectorAll('.soft-tag-transparent').forEach(tag => {
        const text = tag.innerText.trim();
        if (softSkillDetails[text]) {
            tag.setAttribute('title', softSkillDetails[text]);
            tag.setAttribute('data-bs-toggle', 'tooltip');
            tag.setAttribute('data-bs-placement', 'top');
        }
    });

    // Partículas dinámicas dentro de las tarjetas de Skills
    const cards = document.querySelectorAll('#four .card');

    cards.forEach(card => {
        card.style.position = 'relative';
        card.style.overflow = 'hidden';

        card.addEventListener('mouseenter', () => {
            const particle = document.createElement('span');
            particle.className = 'tech-spark';
            
            const size = Math.random() * 6 + 4;
            const x = Math.random() * card.clientWidth;
            const y = Math.random() * card.clientHeight;

            particle.style.cssText = `
                position: absolute;
                top: ${y}px;
                left: ${x}px;
                width: ${size}px;
                height: ${size}px;
                background-color: var(--accent-emerald, #10b981);
                border-radius: 50%;
                opacity: 0.8;
                pointer-events: none;
                transition: transform 0.8s ease-out, opacity 0.8s ease-out;
            `;

            card.appendChild(particle);

            setTimeout(() => {
                particle.style.transform = 'translateY(-30px) scale(1.5)';
                particle.style.opacity = '0';
            }, 50);

            setTimeout(() => particle.remove(), 850);
        });
    });

    // Inicializar tooltips de Bootstrap 5
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));

    const descriptions = document.querySelectorAll('.project-card-description');

    descriptions.forEach(desc => {
        const fullText = desc.innerHTML;
        const plainText = desc.textContent.trim();

        if (plainText.length > 140) {
            const truncatedText = plainText.substring(0, 140) + '...';
            
            desc.innerHTML = `<span class="desc-content">${truncatedText}</span>
                <button class="btn-read-more" style="background:none; border:none; color:var(--accent-emerald, #10b981); font-weight:bold; font-size:0.8rem; cursor:pointer; padding:0; margin-left:5px;">Leer más ▾</button>`;

            const btn = desc.querySelector('.btn-read-more');
            const content = desc.querySelector('.desc-content');
            let isExpanded = false;

            btn.addEventListener('click', () => {
                isExpanded = !isExpanded;
                content.innerHTML = isExpanded ? fullText : truncatedText;
                btn.textContent = isExpanded ? ' Leer menos ▴' : ' Leer más ▾';
            });
        }
    });

    const demoLinks = document.querySelectorAll('.project-link.secondary');

    demoLinks.forEach(link => {
        const href = link.getAttribute('href');

        if (!href || href === '#') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const originalHTML = link.innerHTML;

                link.innerHTML = `<i class="fa-solid fa-hourglass-half"></i> Demo próximamente`;
                link.style.opacity = '0.8';

                setTimeout(() => {
                    link.innerHTML = originalHTML;
                    link.style.opacity = '1';
                }, 2000);
            });
        }
    });

});
