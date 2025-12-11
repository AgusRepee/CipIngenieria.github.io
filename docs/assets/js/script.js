document.addEventListener("DOMContentLoaded", () => {
  // Elementos del DOM
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const contactForm = document.getElementById("contactForm");
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const searchResults = document.getElementById("searchResults");
  const searchContainer = document.getElementById("searchContainer");

  let ticking = false;

  // Efecto de scroll en navbar
  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  // Smooth scroll para enlaces de navegación
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (targetId.startsWith("#")) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          const navbarHeight = navbar.offsetHeight;
          const offsetTop = targetSection.offsetTop - navbarHeight;

          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });

          // Actualizar link activo
          navLinks.forEach((l) => l.classList.remove("active"));
          this.classList.add("active");

          // Cerrar menú móvil de Bootstrap si está abierto
          const navMenu = document.getElementById("navMenu");
          if (navMenu.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
            if (bsCollapse) {
              bsCollapse.hide();
            }
          }
        }
      }
    });
  });

  // Inicializar EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init("zouUYsE9kXyNMEx3d");
  }

  // Validación y envío del formulario
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

    // Obtener valores del formulario
    const formData = {
      nombre: document.getElementById("nombre").value.trim(),
      apellido: document.getElementById("apellido").value.trim(),
      email: document.getElementById("email").value.trim(),
      telefono: document.getElementById("telefono").value.trim(),
      servicio: document.getElementById("servicio").value,
      mensaje: document.getElementById("mensaje").value.trim(),
      };

    // Validación adicional
    if (
      !formData.nombre ||
      !formData.apellido ||
      !formData.email ||
      !formData.telefono ||
      !formData.servicio ||
      !formData.mensaje
    ) {
        showAlert("Por favor, completa todos los campos del formulario.", "warning");
        return;
    }

    // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showAlert("Por favor, ingresa un email válido.", "warning");
        return;
    }

      // Validar teléfono
      const phoneRegex = /^[\d\s\-+()]+$/;
    if (!phoneRegex.test(formData.telefono)) {
        showAlert("Por favor, ingresa un teléfono válido.", "warning");
        return;
      }

      // Deshabilitar el botón de envío
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalButtonText = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';

      try {
        // Enviar email usando EmailJS
        const templateParams = {
          from_name: `${formData.nombre} ${formData.apellido}`,
          from_email: formData.email,
          phone: formData.telefono,
          service: formData.servicio,
          message: formData.mensaje,
          to_email: "arepecka.cip@gmail.com"
        };

        // Credenciales de EmailJS configuradas
        const serviceID = "service_m3omcd9";
        const templateID = "template_wuvhd1g";
        const publicKey = "zouUYsE9kXyNMEx3d";

        await emailjs.send(serviceID, templateID, templateParams, publicKey);

        showAlert("¡Gracias por contactarnos! Hemos recibido tu mensaje y nos pondremos en contacto contigo pronto.", "success");
        contactForm.reset();
      } catch (error) {
        console.error("Error al enviar el email:", error);
        showAlert("Hubo un error al enviar tu mensaje. Por favor, intenta nuevamente o contáctanos directamente por teléfono.", "danger");
      } finally {
        // Rehabilitar el botón
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    });
  }

  // Función para mostrar alertas
  function showAlert(message, type = "info") {
    // Crear elemento de alerta
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = "9999";
    alertDiv.style.minWidth = "300px";
    alertDiv.style.maxWidth = "500px";
    alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  }

  // Animación de contadores
  function animateCounter(element) {
    const target = parseInt(element.getAttribute("data-target"));
    const duration = 2000;
    const start = performance.now();

    // Función de easing para animación más suave
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const current = Math.floor(easedProgress * target);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    requestAnimationFrame(updateCounter);
  }

  // Observer para animar contadores cuando son visibles
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const statNumbers = entry.target.querySelectorAll(".stat-number");
          statNumbers.forEach((stat) => {
            if (!stat.classList.contains("animated")) {
              stat.classList.add("animated");
              animateCounter(stat);
            }
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.3,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  const statsSection = document.querySelector(".stats");
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // Observer para animaciones fade-in
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -80px 0px",
  };

  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Aplicar animaciones a elementos
  const animatedElements = document.querySelectorAll(
    ".service-item, .feature-card, .stat-card, .client-logo"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    fadeInObserver.observe(el);
  });

  // Actualizar enlace activo según scroll
  const sections = document.querySelectorAll("section[id]");

  const updateActiveLink = () => {
    const scrollY = window.pageYOffset || window.scrollY || document.documentElement.scrollTop;
    const navbarHeight = navbar.offsetHeight;
    const windowHeight = window.innerHeight;
    let currentSection = "inicio"; // Por defecto, inicio

    // Si estamos muy arriba (primeros 150px), siempre activar "Inicio"
    if (scrollY < 150) {
      currentSection = "inicio";
    } else {
      // Ordenar las secciones por su posición en la página (de arriba a abajo)
      const sortedSections = Array.from(sections).sort(
        (a, b) => a.offsetTop - b.offsetTop
      );

      // Recorrer las secciones de abajo hacia arriba para encontrar la sección actual
      for (let i = sortedSections.length - 1; i >= 0; i--) {
        const section = sortedSections[i];
        const sectionId = section.getAttribute("id");
        const sectionTop = section.offsetTop - navbarHeight - 50; // Offset para activar un poco antes
        const sectionBottom = sectionTop + section.offsetHeight;

        // Verificar si el scroll está dentro de esta sección
        // Consideramos que estamos en una sección si:
        // 1. Hemos pasado el inicio de la sección
        // 2. Y no hemos llegado al inicio de la siguiente sección (o es la última)
        if (scrollY >= sectionTop) {
          // Si es la última sección o no hay una siguiente, activarla
          if (i === sortedSections.length - 1) {
            currentSection = sectionId;
            break;
          }
          // Si hay una siguiente sección, verificar si aún no la hemos alcanzado
          const nextSection = sortedSections[i + 1];
          const nextSectionTop = nextSection.offsetTop - navbarHeight - 50;
          if (scrollY < nextSectionTop) {
            currentSection = sectionId;
            break;
          }
        }
      }
    }

    // Actualizar el enlace activo
    navLinks.forEach((link) => {
      link.classList.remove("active");
      // Remover también el estado activo de Bootstrap si existe
      const parent = link.closest(".nav-item");
      if (parent) {
        parent.classList.remove("active");
      }
    });
    
    if (currentSection) {
      // Mapeo especial para "Nuestra Empresa" que incluye tanto #nosotros como #valores
      let linkSelector = `.nav-link[href="#${currentSection}"]`;
      
      // Si estamos en #valores, activar también el link de #nosotros (Nuestra Empresa)
      if (currentSection === "valores") {
        linkSelector = `.nav-link[href="#nosotros"]`;
      }
      
      const correspondingLink = document.querySelector(linkSelector);
      if (correspondingLink) {
        correspondingLink.classList.add("active");
        // Agregar también el estado activo al nav-item de Bootstrap
        const parent = correspondingLink.closest(".nav-item");
        if (parent) {
          parent.classList.add("active");
        }
      }
    }
  };

  // Llamar al cargar la página para establecer el estado inicial
  updateActiveLink();

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleScroll();
        updateActiveLink();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Funcionalidad para abrir PDF
  const pdfButton = document.getElementById("pdfButton");
  if (pdfButton) {
    pdfButton.addEventListener("click", () => {
      // Abrir el PDF en una nueva pestaña
      window.open("assets/docs/CIP Consultoría & Ingeniería.pdf", "_blank");
    });
  }

  // Inicializar link activo al cargar la página
  updateActiveLink();

  // También actualizar cuando se redimensiona la ventana
  window.addEventListener("resize", () => {
    updateActiveLink();
  });

  // ====== FUNCIONALIDAD DE BÚSQUEDA ======
  
  // Verificar que los elementos existan
  if (!searchInput || !searchButton || !searchResults || !searchContainer) {
    console.warn("Elementos de búsqueda no encontrados");
  } else {
    // Base de datos de búsqueda
    const searchData = [
      {
        title: "Mediciones",
        keywords: ["mediciones", "vibraciones", "termografía", "puesta a tierra", "disyuntores", "ultrasonido", "bombas de incendio", "co", "co2", "caudales", "auditoría de racks", "auditoria"],
        description: "Vibraciones, termografía, puesta a tierra, disyuntores, espesores por ultrasonido, bombas de incendio, CO/CO₂, caudales y auditoría de racks.",
        section: "servicios"
      },
      {
        title: "Estudios & Trámites",
        keywords: ["estudios", "trámites", "tramites", "clasificación industrial", "clasificacion", "impacto ambiental", "impacto acústico", "acustico", "residuos", "efluentes", "aparatos sometidos a presión", "presion", "ina", "sayds", "opds", "ada", "aysa"],
        description: "Clasificación industrial, impacto ambiental/acústico, residuos y efluentes, aparatos sometidos a presión y gestiones ante INA, SAyDS, OPDS, ADA, AYSA.",
        section: "servicios"
      },
      {
        title: "Gestión & Obras",
        keywords: ["gestión", "gestion", "obras", "iso 14000", "iso 45000", "iso", "matrices legales", "control de contratistas", "seguridad e higiene", "auditorías", "auditorias", "autoprotección", "autoproteccion"],
        description: "Sistemas integrados ISO 14000/45000, matrices legales, control de contratistas, seguridad e higiene en obras, auditorías y autoprotección.",
        section: "servicios"
      },
      {
        title: "Seguridad e Higiene",
        keywords: ["seguridad", "higiene", "prevención", "prevencion", "riesgos"],
        description: "Servicios de seguridad e higiene en obras y sistemas de gestión.",
        section: "servicios"
      },
      {
        title: "Medio Ambiente",
        keywords: ["medio ambiente", "ambiental", "sostenibilidad", "impacto ambiental", "sustentabilidad"],
        description: "Gestión ambiental y estudios de impacto.",
        section: "servicios"
      },
      {
        title: "Ergonomía",
        keywords: ["ergonomía", "ergonomia", "ergonómico", "ergonomico", "puestos de trabajo"],
        description: "Servicios de ergonomía y análisis de puestos de trabajo.",
        section: "servicios"
      },
      {
        title: "Calidad",
        keywords: ["calidad", "iso", "certificación", "certificacion", "sistemas de calidad"],
        description: "Sistemas de gestión de calidad.",
        section: "servicios"
      },
      {
        title: "Ingeniería",
        keywords: ["ingeniería", "ingenieria", "proyectos", "diseño", "diseno", "consultoría", "consultoria"],
        description: "Servicios de ingeniería y consultoría técnica.",
        section: "servicios"
      },
      {
        title: "Contacto",
        keywords: ["contacto", "teléfono", "telefono", "email", "dirección", "direccion", "contactar", "consultas"],
        description: "Información de contacto y formulario.",
        section: "contacto"
      },
      {
        title: "Nosotros",
        keywords: ["nosotros", "quienes somos", "empresa", "equipo", "profesionales", "sobre nosotros"],
        description: "Información sobre la empresa y el equipo.",
        section: "nosotros"
      },
      {
        title: "Clientes",
        keywords: ["clientes", "portfolio", "empresas", "casos", "referencias"],
        description: "Empresas que confían en nosotros.",
        section: "clientes"
      }
    ];

    // Función para buscar
    function performSearch(query) {
      if (!query || query.trim().length < 2) {
        searchResults.style.display = "none";
        return;
      }

      const searchTerm = query.toLowerCase().trim();
      const results = [];

      // Buscar en los datos
      searchData.forEach((item) => {
        const titleMatch = item.title.toLowerCase().includes(searchTerm);
        const keywordMatch = item.keywords.some(keyword => 
          keyword.toLowerCase().includes(searchTerm)
        );
        const descriptionMatch = item.description.toLowerCase().includes(searchTerm);

        if (titleMatch || keywordMatch || descriptionMatch) {
          let score = 0;
          if (titleMatch) score += 3;
          if (keywordMatch) score += 2;
          if (descriptionMatch) score += 1;

          results.push({ ...item, score });
        }
      });

      // Ordenar por relevancia
      results.sort((a, b) => b.score - a.score);

      displaySearchResults(results, searchTerm);
    }

    // Función para mostrar resultados
    function displaySearchResults(results, searchTerm) {
      if (results.length === 0) {
        searchResults.innerHTML = `
          <div class="p-3 text-center text-muted">
            <p class="mb-0">No se encontraron resultados para "${searchTerm}"</p>
          </div>
        `;
        searchResults.style.display = "block";
        return;
      }

      const resultsHTML = results.slice(0, 5).map(result => {
        const highlightedTitle = highlightText(result.title, searchTerm);
        const highlightedDesc = highlightText(result.description.substring(0, 100) + "...", searchTerm);
        
        return `
          <div class="search-result-item p-3 border-bottom" 
               data-section="${result.section}" 
               style="cursor: pointer;">
            <h6 class="mb-1 fw-semibold">${highlightedTitle}</h6>
            <p class="mb-0 text-muted small">${highlightedDesc}</p>
          </div>
        `;
      }).join("");

      searchResults.innerHTML = resultsHTML;

      // Agregar event listeners a los resultados
      searchResults.querySelectorAll(".search-result-item").forEach(item => {
        item.addEventListener("click", () => {
          const section = item.getAttribute("data-section");
          navigateToSection(section);
          searchResults.style.display = "none";
          searchInput.value = "";
        });
        
        item.addEventListener("mouseenter", () => {
          item.style.backgroundColor = "#f8f9fa";
        });
        
        item.addEventListener("mouseleave", () => {
          item.style.backgroundColor = "white";
        });
      });

      searchResults.style.display = "block";
    }

    // Función para resaltar texto
    function highlightText(text, searchTerm) {
      if (!searchTerm) return text;
      // Escapar caracteres especiales para regex
      const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escapedTerm})`, "gi");
      return text.replace(regex, '<mark style="background-color: rgba(255, 72, 10, 0.2); color: #ff480a; font-weight: 600; padding: 0;">$1</mark>');
    }

    // Función para navegar a una sección
    function navigateToSection(sectionId) {
      const section = document.getElementById(sectionId);
      if (section) {
        const navbarHeight = navbar.offsetHeight;
        const offsetTop = section.offsetTop - navbarHeight;

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });

        // Actualizar link activo
        navLinks.forEach((link) => link.classList.remove("active"));
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (correspondingLink) {
          correspondingLink.classList.add("active");
        }
      }
    }

    // Event listeners para búsqueda
    // Búsqueda al escribir
    let searchTimeout;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(searchTimeout);
      const value = e.target.value.trim();
      if (value.length >= 2) {
        searchTimeout = setTimeout(() => {
          performSearch(value);
        }, 300);
      } else {
        searchResults.style.display = "none";
      }
    });

    // Búsqueda al hacer clic en el botón
    searchButton.addEventListener("click", (e) => {
      e.preventDefault();
      performSearch(searchInput.value);
    });

    // Búsqueda al presionar Enter
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        performSearch(searchInput.value);
        const firstResult = searchResults.querySelector(".search-result-item");
        if (firstResult) {
          const section = firstResult.getAttribute("data-section");
          navigateToSection(section);
          searchResults.style.display = "none";
          searchInput.value = "";
        }
      }
    });

    // Cerrar resultados al hacer clic fuera
    document.addEventListener("click", (e) => {
      if (searchContainer && !searchContainer.contains(e.target)) {
        searchResults.style.display = "none";
      }
    });

    // Cerrar con Escape
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchResults.style.display = "none";
        searchInput.blur();
      }
    });
  }

  // ====== CHATBOT ======
  const chatbotToggle = document.getElementById("chatbotToggle");
  const chatbotPanel = document.getElementById("chatbotPanel");
  const chatbotClose = document.getElementById("chatbotClose");
  const chatbotBody = document.getElementById("chatbotBody");
  const chatbotOptions = document.getElementById("chatbotOptions");
  const chatbotMessages = document.getElementById("chatbotMessages");
  const chatbotReset = document.getElementById("chatbotReset");

  // Base de conocimiento del chatbot
  const chatbotKnowledge = {
    servicios: {
      mediciones: {
        title: "Mediciones",
        description: "Ofrecemos servicios de mediciones técnicas especializadas:",
        details: [
          "Vibraciones",
          "Termografía",
          "Puesta a tierra",
          "Disyuntores",
          "Espesores por ultrasonido",
          "Bombas de incendio",
          "Medición de CO/CO₂",
          "Caudales",
          "Auditoría de racks"
        ]
      },
      estudios: {
        title: "Estudios & Trámites",
        description: "Realizamos estudios y gestionamos trámites ante organismos oficiales:",
        details: [
          "Clasificación industrial",
          "Impacto ambiental y acústico",
          "Gestión de residuos y efluentes",
          "Aparatos sometidos a presión",
          "Gestiones ante INA, SAyDS, OPDS, ADA, AYSA"
        ]
      },
      gestion: {
        title: "Gestión & Obras",
        description: "Servicios de gestión integral y seguridad en obras:",
        details: [
          "Sistemas integrados ISO 14000/45000",
          "Matrices legales",
          "Control de contratistas",
          "Seguridad e higiene en obras",
          "Auditorías",
          "Autoprotección"
        ]
      }
    },
    contacto: {
      telefonos: {
        title: "Teléfonos de Contacto",
        details: [
          "+54 9 11 6534-7080 (Ing. Javier Puente)",
          "+54 9 11 3211-7957 (Oficina)"
        ]
      },
      email: {
        title: "Email",
        details: ["myjpuen@yahoo.com.ar"]
      },
      direccion: {
        title: "Dirección",
        details: ["Av. Pres. Juan Domingo Perón 5764, Gral. San Martín, Buenos Aires"]
      },
      horario: {
        title: "Horario de Atención",
        details: ["Lunes a Viernes: 9:00 - 18:00 hs"]
      }
    },
    empresa: {
      quienes: {
        title: "Quiénes Somos",
        description: "CIP Consultora está conformada por un grupo multidisciplinario de profesionales que brindan asesoramiento en seguridad e higiene, medio ambiente, ergonomía, capacitación, calidad e ingeniería, con base en Gral. San Martín, Buenos Aires."
      },
      valores: {
        title: "Nuestros Valores",
        description: "Creemos en la colaboración, el profesionalismo y la mejora continua para construir relaciones de confianza y resultados sostenibles."
      },
      especialidades: {
        title: "Áreas de Especialización",
        details: [
          "Seguridad e Higiene",
          "Medio Ambiente",
          "Ergonomía",
          "Capacitación",
          "Calidad",
          "Ingeniería"
        ]
      }
    },
    clientes: {
      title: "Nuestros Clientes",
      description: "Trabajamos con empresas líderes en diversos sectores industriales, incluyendo:",
      details: [
        "ACINDAR Industria Argentina de Aceros",
        "Logística La Serenísima",
        "Colgate Palmolive Argentina",
        "Rust-Oleum Argentina",
        "Zanella",
        "Montagne Outdoors",
        "Campo Austral",
        "Siegwerk Argentina"
      ]
    }
  };

  // Opciones iniciales del chatbot
  const initialOptions = [
    { id: "servicios", text: "📋 Nuestros Servicios", category: "servicios" },
    { id: "contacto", text: "📞 Información de Contacto", category: "contacto" },
    { id: "empresa", text: "🏢 Sobre la Empresa", category: "empresa" },
    { id: "clientes", text: "👥 Nuestros Clientes", category: "clientes" },
    { id: "formulario", text: "💰 Solicitar Presupuesto", category: "formulario" }
  ];

  let currentOptions = [...initialOptions];
  let conversationHistory = [];

  // Función para mostrar opciones dentro del flujo del chat
  function showOptions(options, appendToMessages = true, delay = 1500) {
    // Crear contenedor de opciones
    const optionsContainer = document.createElement("div");
    optionsContainer.className = "chatbot-options-container";
    optionsContainer.style.opacity = "0";
    optionsContainer.style.transform = "translateY(10px)";
    optionsContainer.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    
    options.forEach(option => {
      const button = document.createElement("button");
      button.className = "chatbot-option";
      button.textContent = option.text;
      button.addEventListener("click", () => handleOptionClick(option));
      optionsContainer.appendChild(button);
    });
    
    if (appendToMessages) {
      // Agregar opciones al flujo de mensajes (historial)
      chatbotMessages.appendChild(optionsContainer);
      chatbotBody.scrollTop = chatbotBody.scrollHeight;
      
      // Mostrar opciones con delay y animación
      setTimeout(() => {
        optionsContainer.style.opacity = "1";
        optionsContainer.style.transform = "translateY(0)";
      }, delay);
    }
    
    return optionsContainer;
  }

  // Función para mostrar indicador de escritura
  function showTypingIndicator() {
    const typingDiv = document.createElement("div");
    typingDiv.className = "chatbot-typing-indicator";
    typingDiv.id = "chatbotTyping";
    typingDiv.innerHTML = `
      <div class="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    chatbotMessages.appendChild(typingDiv);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
  }

  // Función para ocultar indicador de escritura
  function hideTypingIndicator() {
    const typing = document.getElementById("chatbotTyping");
    if (typing) {
      typing.remove();
    }
  }

  // Función para agregar mensaje con animación
  function addMessage(text, type = "bot", showTyping = true) {
    // Mostrar indicador de escritura antes del mensaje del bot
    if (type === "bot" && showTyping) {
      showTypingIndicator();
    }
    
    setTimeout(() => {
      hideTypingIndicator();
      const messageDiv = document.createElement("div");
      messageDiv.className = `chatbot-message ${type}`;
      
      // Convertir saltos de línea en <br> y emojis en texto
      const formattedText = text.replace(/\n/g, '<br>');
      messageDiv.innerHTML = formattedText;
      
      chatbotMessages.appendChild(messageDiv);
      chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }, type === "bot" && showTyping ? 800 : 0);
  }

  // Función para manejar clic en opción
  function handleOptionClick(option) {
    // Ocultar mensaje de bienvenida solo la primera vez
    const welcome = document.getElementById("chatbotWelcome");
    if (welcome && welcome.style.display !== "none") {
      welcome.style.display = "none";
    }

    // Deshabilitar todas las opciones anteriores para evitar clics múltiples
    const allOptions = chatbotMessages.querySelectorAll(".chatbot-option");
    allOptions.forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = "0.6";
      btn.style.cursor = "not-allowed";
    });

    // Ocultar las opciones anteriores con animación
    const allOptionsContainers = chatbotMessages.querySelectorAll(".chatbot-options-container");
    allOptionsContainers.forEach(container => {
      container.style.opacity = "0.5";
      container.style.transform = "translateY(-10px)";
      setTimeout(() => {
        container.style.display = "none";
      }, 300);
    });

    // Agregar mensaje del usuario al historial
    addMessage(option.text, "user", false);
    conversationHistory.push({ type: "user", text: option.text });

    // Responder después de un breve delay (simulando tiempo de procesamiento)
    // Primero mostramos el mensaje del bot, luego las opciones
    setTimeout(() => {
      switch(option.category) {
        case "servicios":
          // Si viene de "Ver otros servicios", mostrar lista de servicios
          if (option.id === "servicios" && conversationHistory.length > 0) {
            showServicesList();
          } else {
            // Primera vez que se selecciona servicios
            showServicesOptions();
          }
          break;
        case "contacto":
          // Si viene de "Ver más información de contacto", mostrar lista de contacto
          if (option.id === "contacto" && conversationHistory.length > 0) {
            showContactList();
          } else {
            // Primera vez que se selecciona contacto
            showContactInfo();
          }
          break;
        case "empresa":
          // Si viene de "Más sobre la empresa", mostrar lista de empresa
          if (option.id === "empresa" && conversationHistory.length > 0) {
            showCompanyList();
          } else {
            // Primera vez que se selecciona empresa
            showCompanyInfo();
          }
          break;
        case "clientes":
          showClientsInfo();
          break;
        case "formulario":
          redirectToForm();
          break;
        case "menu":
          showMainMenu();
          break;
        default:
          if (option.category === "servicio-detalle") {
            showServiceDetails(option.id);
          } else if (option.category === "contacto-detalle") {
            showContactDetails(option.id);
          } else if (option.category === "empresa-detalle") {
            showCompanyDetails(option.id);
          } else if (option.id === "volver") {
            showMainMenu();
          }
      }
    }, 600);
  }

  // Función para mostrar menú principal
  function showMainMenu() {
    addMessage("🏠 **Menú Principal**\n\n¿En qué puedo ayudarte hoy?", "bot", true);
    setTimeout(() => {
      const options = [
        { id: "servicios", text: "📋 Nuestros Servicios", category: "servicios" },
        { id: "contacto", text: "📞 Información de Contacto", category: "contacto" },
        { id: "empresa", text: "🏢 Sobre la Empresa", category: "empresa" },
        { id: "clientes", text: "👥 Nuestros Clientes", category: "clientes" },
        { id: "formulario", text: "💰 Solicitar Presupuesto", category: "formulario" }
      ];
      currentOptions = options;
      showOptions(options, true, 0);
    }, 1500);
  }

  // Funciones para mostrar información
  function showServicesOptions() {
    addMessage("📋 Nuestros Servicios\n\nOfrecemos servicios especializados en tres áreas principales:\n\n🔧 **Mediciones** - Técnicas especializadas para garantizar el correcto funcionamiento de instalaciones\n📄 **Estudios & Trámites** - Gestión de documentación y trámites ante organismos oficiales\n🏗️ **Gestión & Obras** - Sistemas integrados y seguridad en obras\n\nSelecciona una opción para conocer más detalles:", "bot", true);
    // Mostrar opciones después de que el usuario pueda leer el mensaje
    setTimeout(() => {
      showServicesList();
    }, 1800);
  }

  // Función para mostrar la lista de servicios (nivel 2)
  function showServicesList() {
    const options = [
      { id: "mediciones", text: "🔧 Mediciones", category: "servicio-detalle" },
      { id: "estudios", text: "📄 Estudios & Trámites", category: "servicio-detalle" },
      { id: "gestion", text: "🏗️ Gestión & Obras", category: "servicio-detalle" },
      { id: "volver", text: "🏠 Menú principal", category: "menu" }
    ];
    currentOptions = options;
    showOptions(options, true, 0);
  }

  function showServiceDetails(serviceId) {
    const service = chatbotKnowledge.servicios[serviceId];
    if (service) {
      let messageText = `📋 **${service.title}**\n\n${service.description}\n\n✨ **Incluye:**\n${service.details.map(d => `• ${d}`).join("\n")}`;
      
      // Agregar información adicional según el servicio
      if (serviceId === "mediciones") {
        messageText += `\n\n💡 Nuestros técnicos especializados realizan mediciones precisas con equipos certificados para garantizar la seguridad y eficiencia de sus instalaciones.`;
      } else if (serviceId === "estudios") {
        messageText += `\n\n💡 Gestionamos toda la documentación necesaria y realizamos los trámites ante los organismos correspondientes para asegurar el cumplimiento normativo.`;
      } else if (serviceId === "gestion") {
        messageText += `\n\n💡 Implementamos sistemas de gestión integrados y brindamos asesoramiento continuo para mantener el cumplimiento normativo en sus proyectos.`;
      }
      
      messageText += `\n\n¿Te interesa este servicio?`;
      addMessage(messageText, "bot", true);
      
      // Opciones de navegación después de ver el detalle (con delay para leer)
      setTimeout(() => {
        const options = [
          { id: "servicios", text: "📋 Ver otros servicios", category: "servicios" },
          { id: "formulario", text: "💰 Solicitar presupuesto", category: "formulario" },
          { id: "contacto", text: "📞 Contactar directamente", category: "contacto" },
          { id: "volver", text: "🏠 Menú principal", category: "menu" }
        ];
        currentOptions = options;
        showOptions(options, true, 0);
      }, 2000);
    }
  }

  function showContactInfo() {
    addMessage("📞 **Información de Contacto**\n\nEstamos aquí para ayudarte. Puedes contactarnos de diferentes formas:\n\n📞 **Teléfonos** - Llamadas y WhatsApp\n📧 **Email** - Consultas por correo\n📍 **Dirección** - Visítanos en nuestra oficina\n🕐 **Horario** - Conoce nuestros horarios de atención\n\nSelecciona una opción para ver los detalles:", "bot", true);
    setTimeout(() => {
      showContactList();
    }, 1800);
  }

  // Función para mostrar la lista de opciones de contacto (nivel 2)
  function showContactList() {
    const options = [
      { id: "telefonos", text: "📞 Teléfonos", category: "contacto-detalle" },
      { id: "email", text: "📧 Email", category: "contacto-detalle" },
      { id: "direccion", text: "📍 Dirección", category: "contacto-detalle" },
      { id: "horario", text: "🕐 Horario", category: "contacto-detalle" },
      { id: "volver", text: "🏠 Menú principal", category: "menu" }
    ];
    currentOptions = options;
    showOptions(options, true, 0);
  }

  function showContactDetails(contactId) {
    const contact = chatbotKnowledge.contacto[contactId];
    if (contact) {
      let messageText = `📋 ${contact.title}\n\n`;
      
      if (contactId === "telefonos") {
        messageText += `📞 ${contact.details[0]}\n📞 ${contact.details[1]}\n\n`;
        messageText += `💡 Puedes llamarnos o contactarnos por WhatsApp. También puedes usar el botón de WhatsApp en nuestra página.`;
      } else if (contactId === "email") {
        messageText += `📧 **${contact.details[0]}**\n\n`;
        messageText += `💡 Envíanos un email con tu consulta y te responderemos a la brevedad. También puedes usar el formulario de contacto en nuestra página.`;
      } else if (contactId === "direccion") {
        messageText += `📍 **${contact.details[0]}**\n\n`;
        messageText += `💡 Estamos ubicados en General San Martín, Buenos Aires. Puedes visitarnos en nuestro horario de atención.`;
      } else if (contactId === "horario") {
        messageText += `🕐 **${contact.details[0]}**\n\n`;
        messageText += `💡 Nuestro horario de atención es de lunes a viernes. Para consultas urgentes fuera de horario, puedes enviarnos un email.`;
      } else {
        messageText += contact.details.join("\n");
      }
      
      addMessage(messageText, "bot", true);
      // Opciones de navegación después de ver el detalle (con delay para leer)
      setTimeout(() => {
        const options = [
          { id: "contacto", text: "📞 Ver más información de contacto", category: "contacto" },
          { id: "formulario", text: "✉️ Enviar consulta", category: "formulario" },
          { id: "volver", text: "🏠 Menú principal", category: "menu" }
        ];
        currentOptions = options;
        showOptions(options, true, 0);
      }, 2000);
    }
  }

  function showCompanyInfo() {
    addMessage("🏢 **Sobre la Empresa**\n\nConoce más sobre CIP Consultoría & Ingeniería:\n\n👥 **Quiénes Somos** - Nuestro equipo y experiencia\n💎 **Nuestros Valores** - Los pilares de nuestro trabajo\n🎯 **Especialidades** - Áreas de expertise\n\nSelecciona una opción para conocer más:", "bot", true);
    setTimeout(() => {
      showCompanyList();
    }, 1800);
  }

  // Función para mostrar la lista de opciones de empresa (nivel 2)
  function showCompanyList() {
    const options = [
      { id: "quienes", text: "👥 Quiénes Somos", category: "empresa-detalle" },
      { id: "valores", text: "💎 Nuestros Valores", category: "empresa-detalle" },
      { id: "especialidades", text: "🎯 Especialidades", category: "empresa-detalle" },
      { id: "volver", text: "🏠 Menú principal", category: "menu" }
    ];
    currentOptions = options;
    showOptions(options, true, 0);
  }

  function showCompanyDetails(detailId) {
    const detail = chatbotKnowledge.empresa[detailId];
    if (detail) {
      let message = `📋 **${detail.title}**\n\n${detail.description || ""}`;
      if (detail.details) {
        message += `\n\n✨ **Nuestras especialidades incluyen:**\n${detail.details.map(d => `• ${d}`).join("\n")}`;
      }
      
      // Agregar información contextual
      if (detailId === "quienes") {
        message += `\n\n💡 Somos un equipo multidisciplinario con base en Gral. San Martín, Buenos Aires, comprometidos con la excelencia y el cumplimiento normativo.`;
      } else if (detailId === "valores") {
        message += `\n\n💡 Estos valores guían cada proyecto y relación con nuestros clientes, asegurando resultados de calidad y relaciones duraderas.`;
      } else if (detailId === "especialidades") {
        message += `\n\n💡 Nuestro equipo cuenta con experiencia certificada en cada una de estas áreas, permitiéndonos ofrecer soluciones integrales.`;
      }
      
      message += `\n\n¿Quieres conocer más sobre nosotros?`;
      addMessage(message, "bot", true);
      
      // Opciones de navegación después de ver el detalle (con delay para leer)
      setTimeout(() => {
        const options = [
          { id: "empresa", text: "🏢 Más sobre la empresa", category: "empresa" },
          { id: "servicios", text: "📋 Ver nuestros servicios", category: "servicios" },
          { id: "formulario", text: "✉️ Contactarnos", category: "formulario" },
          { id: "volver", text: "🏠 Menú principal", category: "menu" }
        ];
        currentOptions = options;
        showOptions(options, true, 0);
      }, 2000);
    }
  }

  function showClientsInfo() {
    const clients = chatbotKnowledge.clientes;
    addMessage(`👥 **${clients.title}**\n\n${clients.description}\n\n**Algunos de nuestros clientes:**\n${clients.details.map(d => `• ${d}`).join("\n")}\n\n💡 Trabajamos con empresas líderes en diversos sectores industriales, brindando soluciones personalizadas y de calidad.\n\n¿Te interesa conocer nuestros servicios?`, "bot", true);
    setTimeout(() => {
      const options = [
        { id: "servicios", text: "📋 Ver nuestros servicios", category: "servicios" },
        { id: "formulario", text: "💰 Solicitar presupuesto", category: "formulario" },
        { id: "contacto", text: "📞 Contactar", category: "contacto" },
        { id: "volver", text: "🏠 Menú principal", category: "menu" }
      ];
      currentOptions = options;
      showOptions(options, true, 0);
    }, 2000);
  }

  function redirectToForm() {
    addMessage("✅ Perfecto, te redirigiré al formulario de contacto donde podrás enviarnos tu consulta o solicitar un presupuesto...");
    setTimeout(() => {
      const contactoSection = document.getElementById("contacto");
      if (contactoSection) {
        const navbarHeight = navbar.offsetHeight;
        const offsetTop = contactoSection.offsetTop - navbarHeight;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
        // Cerrar el panel pero mantener el botón visible en tamaño normal
        chatbotPanel.classList.remove("active");
        // Asegurar que el botón esté visible en tamaño normal (sin minimizar)
        if (chatbotToggle) {
          chatbotToggle.style.display = "flex";
          chatbotToggle.classList.remove("minimized");
        }
      }
    }, 1000);
  }

  function resetChatbot() {
    chatbotMessages.innerHTML = "";
    conversationHistory = [];
    currentOptions = [...initialOptions];
    hideTypingIndicator();
    const welcome = document.getElementById("chatbotWelcome");
    if (welcome) {
      welcome.style.display = "block";
    }
    chatbotBody.scrollTop = 0;
    // Mostrar opciones iniciales
    setTimeout(() => {
      showOptions(initialOptions);
    }, 100);
  }

  // Event listeners
  if (chatbotToggle && chatbotPanel) {
    chatbotToggle.addEventListener("click", () => {
      chatbotPanel.classList.add("active");
      chatbotToggle.style.display = "none";
      chatbotToggle.classList.remove("minimized");
      // Si no hay mensajes, mostrar opciones iniciales
      if (chatbotMessages.children.length === 0) {
        const welcome = document.getElementById("chatbotWelcome");
        if (welcome && welcome.style.display !== "none") {
          // Esperar un momento para que se vea el mensaje de bienvenida
          setTimeout(() => {
            showOptions(initialOptions);
          }, 500);
        } else {
          showOptions(initialOptions);
        }
      }
    });

    if (chatbotClose) {
      chatbotClose.addEventListener("click", () => {
        chatbotPanel.classList.remove("active");
        setTimeout(() => {
          chatbotToggle.style.display = "flex";
          chatbotToggle.classList.remove("minimized");
        }, 300);
      });
    }

    if (chatbotReset) {
      chatbotReset.addEventListener("click", () => {
        resetChatbot();
      });
    }
  }
});
