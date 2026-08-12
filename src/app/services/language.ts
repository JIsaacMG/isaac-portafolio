import { Injectable, signal, computed } from '@angular/core';

export type Language = 'es' | 'en';

@Injectable({
    providedIn: 'root',
})
export class LanguageService {

    currentLang = signal<Language>('es');

    private translations = {
        es: {
            navbar: {
                inicio: 'Inicio',
                sobreMi: 'Sobre mí',
                habilidades: 'Habilidades',
                proyectos: 'Proyectos',
                contacto: 'Contacto',
            },
            hero: {
                badge: 'Full Stack Java Developer',
                saludo: 'Hola, soy',
                descripcion:
                    'Especializado en el desarrollo de aplicaciones web robustas con Java, Spring Boot y Angular. Apasionado por la arquitectura limpia y el código escalable.',
                btnProyectos: 'Ver Proyectos',
            },
            about: {
                titulo: 'Sobre',
                tituloHighlight: 'mí',
                rol: 'Desarrollador Full Stack',
                bioLead:
                    'Ingeniero en Sistemas Computacionales, enfocado en Java, Spring Boot, Angular y bases de datos.',
                bioDetail:
                    'Me gusta entender cómo funcionan las cosas, encontrar soluciones a problemas y convertir ideas en aplicaciones funcionales. Disfruto especialmente el proceso de aprender nuevas tecnologías y llevar ese conocimiento a proyectos reales.',
                ubicacionLabel: 'Ubicación:',
                ubicacionValue: 'México',
                educacionLabel: 'Educación:',
                educacionValue: 'Ing. en Sistemas Computacionales',
                enfoqueLabel: 'Enfoque:',
                enfoqueValue: 'Arquitectura REST, Código Limpio & Microservicios',
                cardBuenasPracticasTitulo: 'Buenas Prácticas',
                cardBuenasPracticasTexto:
                    'Orientado a seguir patrones de diseño, principios SOLID, desacoplamiento entre capas (Backend/Frontend) y control de versiones profesional con Git.',
                cardMasAllaTitulo: 'Más allá del código',
                cardMasAllaTexto:
                    'Cuando no estoy programando, probablemente estoy escuchando música, descubriendo algo nuevo de tecnología o disfrutando de alguna de mis series favoritas. Me gusta aprender constantemente y experimentar con nuevas ideas.',
                badges: {
                    java: '☕ Java',
                    musica: '🎧 Música',
                    gaming: '🎮 Gaming',
                    aprendizaje: '📚 Aprendizaje',
                    tecnologia: '💻 Tecnología',
                },
            },
            skills: {
                titulo: 'Stack',
                tituloHighlight: 'Tecnológico',
                catFrontend: 'Frontend',
                catBackend: 'Backend & BD',
                catHerramientas: 'Herramientas & IDEs',
            },
            projects: {
                titulo: 'Proyectos',
                tituloHighlight: 'Destacados',
                badgeInst: 'Proyecto Institucional',
                badgePersonal: 'Proyecto Personal Full Stack',
                modulos: 'Módulos Principales:',
                caracteristicas: 'Características Principales:',
                repoBackend: 'Repo Backend',
                repoFrontend: 'Repo Frontend',
                vistaAmpliada: 'Vista Ampliada de Captura',
                anterior: 'Anterior',
                siguiente: 'Siguiente',
                proyectosList: {
                    asesorias: {
                        titulo:
                            'Sistema Web para el Departamento de Ciencias Básicas (ITTol)',
                        descripcion:
                            'Plataforma web modular desarrollada bajo la metodología en cascada para centralizar recursos educativos digitales, programar asesorías y gestionar información académica de las asignaturas.',
                        mod1Titulo: 'Gestión de Asesorías:',
                        mod1Desc:
                            'Coordinación de sesiones entre docentes y estudiantes con ejercicios temáticos.',
                        mod2Titulo: 'Recursos Digitales:',
                        mod2Desc:
                            'Editor enriquecido integrado con fórmulas matemáticas, gráficos GeoGebra y simulaciones.',
                        mod3Titulo: 'Administración & Reportes:',
                        mod3Desc:
                            'Control de planes de estudio y generación automatizada de reportes en PDF.',
                    },
                    inventario: {
                        titulo: 'Sistema de Gestión de Inventarios',
                        descripcion:
                            'Aplicación web distribuida construida bajo una arquitectura desacoplada. Integra una API REST robusta en Spring Boot con un cliente dinámico desarrollado en Angular.',
                        mod1Titulo: 'API RESTful (Backend):',
                        mod1Desc:
                            'Operaciones CRUD complejas, manejo global de excepciones y persistencia de datos.',
                        mod2Titulo: 'Cliente SPA (Frontend):',
                        mod2Desc:
                            'Interfaz reactiva, enrutamiento dinámico, formularios validados y consumo de servicios HTTP.',
                    },
                },
            },
            contact: {
                titulo: 'Hablemos /',
                tituloHighlight: 'Contacto',
                subtitulo:
                    '¿Tienes un proyecto en mente o buscas un desarrollador Full Stack? ¡Ponte en contacto conmigo!',
                linkedInSub: 'Conectemos profesionalmente',
                githubSub: 'Explora mis repositorios',
                copiarCorreo: 'Copiar Correo',
                correoCopiado: '¡Copiado!',
                enviarCorreo: 'Enviar Correo',
            },
            footer: {
                desarrolladoCon: 'Esta página se desarrolló con:',
                derechos: 'Todos los derechos reservados.',
                tecnologias: 'Desarrollado con Angular & Bootstrap.',
            },
        },
        en: {
            navbar: {
                inicio: 'Home',
                sobreMi: 'About Me',
                habilidades: 'Skills',
                proyectos: 'Projects',
                contacto: 'Contact',
            },
            hero: {
                badge: 'Full Stack Java Developer',
                saludo: "Hello, I'm",
                descripcion:
                    'Specialized in building robust web applications with Java, Spring Boot, and Angular. Passionate about clean architecture and scalable code.',
                btnProyectos: 'View Projects',
            },
            about: {
                titulo: 'About',
                tituloHighlight: 'me',
                rol: 'Full Stack Developer',
                bioLead:
                    'Computer Systems Engineer focused on Java, Spring Boot, Angular, and databases.',
                bioDetail:
                    'I enjoy understanding how things work, solving problems, and turning ideas into functional applications. I especially love learning new technologies and applying that knowledge to real-world projects.',
                ubicacionLabel: 'Location:',
                ubicacionValue: 'Mexico',
                educacionLabel: 'Education:',
                educacionValue: 'B.S. in Computer Systems Engineering',
                enfoqueLabel: 'Focus:',
                enfoqueValue: 'REST Architecture, Clean Code & Microservices',
                cardBuenasPracticasTitulo: 'Best Practices',
                cardBuenasPracticasTexto:
                    'Oriented towards design patterns, SOLID principles, layer decoupling (Backend/Frontend), and professional version control with Git.',
                cardMasAllaTitulo: 'Beyond Code',
                cardMasAllaTexto:
                    'When I am not coding, I am likely listening to music, exploring tech news, or enjoying my favorite series. I love continuous learning and experimenting with new ideas.',
                badges: {
                    java: '☕ Java',
                    musica: '🎧 Music',
                    gaming: '🎮 Gaming',
                    aprendizaje: '📚 Learning',
                    tecnologia: '💻 Tech',
                },
            },
            skills: {
                titulo: 'Tech',
                tituloHighlight: 'Stack',
                catFrontend: 'Frontend',
                catBackend: 'Backend & DB',
                catHerramientas: 'Tools & IDEs',
            },
            projects: {
                titulo: 'Featured',
                tituloHighlight: 'Projects',
                badgeInst: 'Institutional Project',
                badgePersonal: 'Full Stack Personal Project',
                modulos: 'Main Modules:',
                caracteristicas: 'Key Features:',
                repoBackend: 'Backend Repo',
                repoFrontend: 'Frontend Repo',
                vistaAmpliada: 'Expanded Image View',
                anterior: 'Previous',
                siguiente: 'Next',
                proyectosList: {
                    asesorias: {
                        titulo:
                            'Web System for the Basic Sciences Department (ITTol)',
                        descripcion:
                            'Modular web platform developed using waterfall methodology to centralize digital educational resources, schedule tutoring sessions, and manage academic data.',
                        mod1Titulo: 'Tutoring Management:',
                        mod1Desc:
                            'Session coordination between teachers and students with topic exercises.',
                        mod2Titulo: 'Digital Resources:',
                        mod2Desc:
                            'Rich editor integrated with math formulas, GeoGebra graphs, and simulations.',
                        mod3Titulo: 'Admin & Reporting:',
                        mod3Desc:
                            'Curriculum management and automated PDF report generation.',
                    },
                    inventario: {
                        titulo: 'Inventory Management System',
                        descripcion:
                            'Distributed web application built on a decoupled architecture. Combines a robust Spring Boot REST API with a dynamic Angular client.',
                        mod1Titulo: 'RESTful API (Backend):',
                        mod1Desc:
                            'Complex CRUD operations, global exception handling, and data persistence.',
                        mod2Titulo: 'SPA Client (Frontend):',
                        mod2Desc:
                            'Reactive UI, dynamic routing, validated forms, and HTTP service consumption.',
                    },
                },
            },
            contact: {
                titulo: "Let's Talk /",
                tituloHighlight: 'Contact',
                subtitulo:
                    'Have a project in mind or looking for a Full Stack / Backend developer? Get in touch!',
                linkedInSub: "Let's connect professionally",
                githubSub: 'Explore my repositories',
                copiarCorreo: 'Copy Email',
                correoCopiado: 'Copied!',
                enviarCorreo: 'Send Email',
            },
            footer: {
                desarrolladoCon: 'This site was built with:',
                derechos: 'All rights reserved.',
                tecnologias: 'Built with Angular & Bootstrap.',
            },
        },
    };


    t = computed(() => this.translations[this.currentLang()]);


    setLanguage(lang: Language) {
        this.currentLang.set(lang);
    }

    toggleLanguage() {
        this.currentLang.update((lang) => (lang === 'es' ? 'en' : 'es'));
    }
}