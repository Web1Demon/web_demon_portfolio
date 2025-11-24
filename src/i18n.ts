import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "// home",
        "expertise": "// expertise",
        "work": "// work",
        "experience": "// experience",
        "contact": "// contact"
      },
      "hero": {
        "greeting": "Hi, my name is",
        "title": "Web Demon.",
        "subtitle": "Software Engineer,\nFront-end & App Developer.",
        "description": "I'm a developer devoted to creating great web experiences focused on React, Laravel, and React Native based in Nigeria."
      },
      "expertise": {
        "title": "My Expertise",
        "items": {
          "software": {
            "title": "Software Development",
            "description": "Experienced in both functional and OOP: PHP, Laravel, GoLang.",
            "details": "I have a strong foundation in computer science principles, with extensive experience in both functional and object-oriented programming paradigms. My journey began with PHP and Laravel, where I learned the importance of clean, maintainable code. Over the years, I have expanded my skillset to include modern languages like React Native and TypeScript, allowing me to build robust applications across various platforms."
          },
          "frontend": {
            "title": "Frontend Dev",
            "description": "Passionate about UI/UX. Over 2 years of development experience in HTML, CSS, JS, TailwindCSS, React and NextJS frameworks.",
            "details": "Frontend development is where creativity meets logic. I specialize in building pixel-perfect user interfaces that are not only visually appealing but also highly performant. My expertise lies in the React ecosystem, including Next.js for server-side rendering and static site generation. I pay close attention to accessibility and responsiveness, ensuring that every user has a seamless experience."
          },
          "mobile": {
            "title": "React Native Dev",
            "description": "Skilled in developing hybrid mobile apps and cross-platform solutions using the React Native framework.",
            "details": "React Native has revolutionized cross-platform mobile development, and I have embraced it fully. I have successfully delivered multiple production-grade applications for both Android and iOS using a single codebase. My experience includes state management with Bloc and Provider, integrating native APIs, and optimizing app performance for a native-like feel."
          }
        }
      },
      "work": {
        "title": "My Work"
      },
      "experience": {
        "title": "Professional Experience",
        "present": "Present",
        "items": {
          "projectx": {
            "role": "Co-Founder",
            "company": "ProjectX",
            "period": "2024 - Present",
            "location": "San Fransisco, USA",
            "description": "Co-founded ProjectX, managing end-to-end technical infrastructure, including server architecture and automation pipeline development."
          },
          "accessence": {
            "role": "Front-end Developer",
            "company": "Accessence",
            "period": "2022 - 2024",
            "location": "Owerri, Nigeria",
            "description": "Led a frontend team to design and develop robust B2C and B2B Travel Tech solutions, utilizing React/Next.js and React Native."
          },
          "freelancer": {
            "role": "Web Developer",
            "company": "Freelancer",
            "period": "2022 - 2025",
            "location": "Remote (Owerri)",
            "description": "Developed the UI and UX eco-system for a conference event platform using modular component structures."
          }
        }
      },
      "contact": {
        "title": "Get In Touch",
        "subtitle": "04. What's Next?",
        "description": "Available for select freelance opportunities. Have an exciting project you need help with? Send me an email.",
        "namePlaceholder": "Name",
        "emailPlaceholder": "Email",
        "messagePlaceholder": "Message",
        "submitButton": "Shoot me a message",
        "sending": "Shooting...",
        "sent": "Sent!"
      },
      "footer": {
        "rights": "All rights reserved."
      }
    }
  },
  zh: {
    translation: {
      "nav": {
        "home": "// 首页",
        "expertise": "// 专长",
        "work": "// 作品",
        "experience": "// 经历",
        "contact": "// 联系"
      },
      "hero": {
        "greeting": "你好，我是",
        "title": "Web Demon.",
        "subtitle": "软件工程师，\n前端与应用开发者。",
        "description": "我是一名致力于创造卓越网络体验的开发者，专注于 React、Laravel 和 React Native，常驻尼日利亚。"
      },
      "expertise": {
        "title": "我的专长",
        "items": {
          "software": {
            "title": "软件开发",
            "description": "精通函数式和面向对象编程：PHP、Laravel、GoLang。",
            "details": "我在计算机科学原理方面有扎实的基础，在函数式和面向对象编程范式方面都有丰富的经验。我的旅程始于 PHP 和 Laravel，在那里我学会了干净、可维护代码的重要性。多年来，我将技能扩展到包括 React Native 和 TypeScript 等现代语言，使我能够跨各种平台构建强大的应用程序。"
          },
          "frontend": {
            "title": "前端开发",
            "description": "热衷于 UI/UX。拥有超过 2 年的 HTML、CSS、JS、TailwindCSS、React 和 NextJS 框架开发经验。",
            "details": "前端开发是创造力与逻辑的结合。我专注于构建像素完美的用户界面，这些界面不仅视觉上吸引人，而且性能卓越。我的专长在于 React 生态系统，包括用于服务器端渲染和静态站点生成的 Next.js。我非常注重可访问性和响应性，确保每个用户都有无缝的体验。"
          },
          "mobile": {
            "title": "React Native 开发",
            "description": "熟练使用 React Native 框架开发混合移动应用和跨平台解决方案。",
            "details": "React Native 彻底改变了跨平台移动开发，我完全接受了它。我已成功使用单一代码库为 Android 和 iOS 交付了多个生产级应用程序。我的经验包括使用 Bloc 和 Provider 进行状态管理、集成原生 API 以及优化应用性能以获得类似原生的感觉。"
          }
        }
      },
      "work": {
        "title": "我的作品"
      },
      "experience": {
        "title": "职业经历",
        "present": "至今",
        "items": {
          "projectx": {
            "role": "联合创始人",
            "company": "ProjectX",
            "period": "2024 - 至今",
            "location": "旧金山，美国",
            "description": "联合创立 ProjectX，管理端到端技术基础设施，包括服务器架构和自动化管道开发。"
          },
          "accessence": {
            "role": "前端开发人员",
            "company": "Accessence",
            "period": "2022 - 2024",
            "location": "奥韦里，尼日利亚",
            "description": "领导前端团队设计和开发强大的 B2C 和 B2B 旅游科技解决方案，使用 React/Next.js 和 React Native。"
          },
          "freelancer": {
            "role": "网页开发人员",
            "company": "自由职业者",
            "period": "2022 - 2025",
            "location": "远程（奥韦里）",
            "description": "使用模块化组件结构为会议活动平台开发 UI 和 UX 生态系统。"
          }
        }
      },
      "contact": {
        "title": "保持联系",
        "subtitle": "04. 下一步？",
        "description": "接受精选自由职业机会。有令人兴奋的项目需要帮助吗？给我发邮件。",
        "namePlaceholder": "姓名",
        "emailPlaceholder": "电子邮件",
        "messagePlaceholder": "消息",
        "submitButton": "发送消息",
        "sending": "发送中...",
        "sent": "已发送！"
      },
      "footer": {
        "rights": "版权所有。"
      }
    }
  },
  es: {
    translation: {
      "nav": {
        "home": "// inicio",
        "expertise": "// experiencia",
        "work": "// trabajo",
        "experience": "// trayectoria",
        "contact": "// contacto"
      },
      "hero": {
        "greeting": "Hola, mi nombre es",
        "title": "Web Demon.",
        "subtitle": "Ingeniero de Software,\nDesarrollador Frontend y de Apps.",
        "description": "Soy un desarrollador dedicado a crear grandes experiencias web enfocadas en React, Laravel y React Native, con base en Nigeria."
      },
      "expertise": {
        "title": "Mi Experiencia",
        "items": {
          "software": {
            "title": "Desarrollo de Software",
            "description": "Experimentado en programación funcional y POO: PHP, Laravel, GoLang.",
            "details": "Tengo una sólida base en principios de ciencias de la computación, con amplia experiencia en paradigmas de programación funcional y orientada a objetos. Mi viaje comenzó con PHP y Laravel, donde aprendí la importancia del código limpio y mantenible. A lo largo de los años, he ampliado mis habilidades para incluir lenguajes modernos como React Native y TypeScript, lo que me permite construir aplicaciones robustas en varias plataformas."
          },
          "frontend": {
            "title": "Desarrollo Frontend",
            "description": "Apasionado por UI/UX. Más de 2 años de experiencia en desarrollo con HTML, CSS, JS, TailwindCSS, React y frameworks NextJS.",
            "details": "El desarrollo frontend es donde la creatividad se encuentra con la lógica. Me especializo en construir interfaces de usuario perfectas en píxeles que no solo son visualmente atractivas sino también altamente eficientes. Mi experiencia radica en el ecosistema React, incluido Next.js para renderizado del lado del servidor y generación de sitios estáticos. Presto mucha atención a la accesibilidad y la capacidad de respuesta, asegurando que cada usuario tenga una experiencia perfecta."
          },
          "mobile": {
            "title": "Desarrollo React Native",
            "description": "Hábil en el desarrollo de aplicaciones móviles híbridas y soluciones multiplataforma usando el framework React Native.",
            "details": "React Native ha revolucionado el desarrollo móvil multiplataforma, y lo he adoptado por completo. He entregado con éxito múltiples aplicaciones de grado de producción para Android e iOS usando una sola base de código. Mi experiencia incluye gestión de estado con Bloc y Provider, integración de APIs nativas y optimización del rendimiento de la aplicación para una sensación nativa."
          }
        }
      },
      "work": {
        "title": "Mi Trabajo"
      },
      "experience": {
        "title": "Experiencia Profesional",
        "present": "Presente",
        "items": {
          "projectx": {
            "role": "Co-Fundador",
            "company": "ProjectX",
            "period": "2024 - Presente",
            "location": "San Francisco, EE.UU.",
            "description": "Co-fundé ProjectX, gestionando la infraestructura técnica de extremo a extremo, incluida la arquitectura del servidor y el desarrollo de pipelines de automatización."
          },
          "accessence": {
            "role": "Desarrollador Frontend",
            "company": "Accessence",
            "period": "2022 - 2024",
            "location": "Owerri, Nigeria",
            "description": "Lideré un equipo frontend para diseñar y desarrollar soluciones robustas de Travel Tech B2C y B2B, utilizando React/Next.js y React Native."
          },
          "freelancer": {
            "role": "Desarrollador Web",
            "company": "Freelancer",
            "period": "2022 - 2025",
            "location": "Remoto (Owerri)",
            "description": "Desarrollé el ecosistema de UI y UX para una plataforma de eventos de conferencias utilizando estructuras de componentes modulares."
          }
        }
      },
      "contact": {
        "title": "Ponte en Contacto",
        "subtitle": "04. ¿Qué Sigue?",
        "description": "Disponible para oportunidades freelance selectas. ¿Tienes un proyecto emocionante en el que necesitas ayuda? Envíame un correo electrónico.",
        "namePlaceholder": "Nombre",
        "emailPlaceholder": "Correo Electrónico",
        "messagePlaceholder": "Mensaje",
        "submitButton": "Envíame un mensaje",
        "sending": "Enviando...",
        "sent": "¡Enviado!"
      },
      "footer": {
        "rights": "Todos los derechos reservados."
      }
    }
  },
  hi: {
    translation: {
      "nav": {
        "home": "// होम",
        "expertise": "// विशेषज्ञता",
        "work": "// काम",
        "experience": "// अनुभव",
        "contact": "// संपर्क"
      },
      "hero": {
        "greeting": "नमस्ते, मेरा नाम है",
        "title": "Web Demon.",
        "subtitle": "सॉफ्टवेयर इंजीनियर,\nफ्रंट-एंड और ऐप डेवलपर।",
        "description": "मैं एक डेवलपर हूं जो नाइजीरिया में स्थित React, Laravel और React Native पर केंद्रित बेहतरीन वेब अनुभव बनाने के लिए समर्पित है।"
      },
      "expertise": {
        "title": "मेरी विशेषज्ञता",
        "items": {
          "software": {
            "title": "सॉफ्टवेयर विकास",
            "description": "फंक्शनल और OOP दोनों में अनुभवी: PHP, Laravel, GoLang।",
            "details": "मेरे पास कंप्यूटर विज्ञान सिद्धांतों में एक मजबूत नींव है, फंक्शनल और ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग पैराडाइम दोनों में व्यापक अनुभव के साथ। मेरी यात्रा PHP और Laravel से शुरू हुई, जहां मैंने स्वच्छ, रखरखाव योग्य कोड के महत्व को सीखा। वर्षों में, मैंने अपने कौशल को React Native और TypeScript जैसी आधुनिक भाषाओं को शामिल करने के लिए विस्तारित किया है, जिससे मुझे विभिन्न प्लेटफार्मों पर मजबूत एप्लिकेशन बनाने की अनुमति मिलती है।"
          },
          "frontend": {
            "title": "फ्रंटएंड विकास",
            "description": "UI/UX के प्रति जुनूनी। HTML, CSS, JS, TailwindCSS, React और NextJS फ्रेमवर्क में 2 साल से अधिक का विकास अनुभव।",
            "details": "फ्रंटएंड विकास वह जगह है जहां रचनात्मकता तर्क से मिलती है। मैं पिक्सेल-परफेक्ट यूजर इंटरफेस बनाने में विशेषज्ञ हूं जो न केवल दृष्टिगत रूप से आकर्षक हैं बल्कि अत्यधिक प्रदर्शनकारी भी हैं। मेरी विशेषज्ञता React इकोसिस्टम में निहित है, जिसमें सर्वर-साइड रेंडरिंग और स्टैटिक साइट जनरेशन के लिए Next.js शामिल है। मैं पहुंच और उत्तरदायित्व पर बहुत ध्यान देता हूं, यह सुनिश्चित करते हुए कि प्रत्येक उपयोगकर्ता को एक सहज अनुभव मिले।"
          },
          "mobile": {
            "title": "React Native विकास",
            "description": "React Native फ्रेमवर्क का उपयोग करके हाइब्रिड मोबाइल ऐप और क्रॉस-प्लेटफ़ॉर्म समाधान विकसित करने में कुशल।",
            "details": "React Native ने क्रॉस-प्लेटफ़ॉर्म मोबाइल विकास में क्रांति ला दी है, और मैंने इसे पूरी तरह से अपनाया है। मैंने एक ही कोडबेस का उपयोग करके Android और iOS दोनों के लिए कई उत्पादन-ग्रेड एप्लिकेशन सफलतापूर्वक वितरित किए हैं। मेरे अनुभव में Bloc और Provider के साथ स्टेट मैनेजमेंट, नेटिव API को एकीकृत करना और नेटिव जैसा अनुभव के लिए ऐप प्रदर्शन को अनुकूलित करना शामिल है।"
          }
        }
      },
      "work": {
        "title": "मेरा काम"
      },
      "experience": {
        "title": "व्यावसायिक अनुभव",
        "present": "वर्तमान",
        "items": {
          "projectx": {
            "role": "सह-संस्थापक",
            "company": "ProjectX",
            "period": "2024 - वर्तमान",
            "location": "सैन फ्रांसिस्को, यूएसए",
            "description": "ProjectX की सह-स्थापना की, सर्वर आर्किटेक्चर और ऑटोमेशन पाइपलाइन विकास सहित एंड-टू-एंड तकनीकी बुनियादी ढांचे का प्रबंधन किया।"
          },
          "accessence": {
            "role": "फ्रंट-एंड डेवलपर",
            "company": "Accessence",
            "period": "2022 - 2024",
            "location": "ओवेरी, नाइजीरिया",
            "description": "React/Next.js और React Native का उपयोग करते हुए मजबूत B2C और B2B ट्रैवल टेक समाधानों को डिजाइन और विकसित करने के लिए एक फ्रंटएंड टीम का नेतृत्व किया।"
          },
          "freelancer": {
            "role": "वेब डेवलपर",
            "company": "फ्रीलांसर",
            "period": "2022 - 2025",
            "location": "रिमोट (ओवेरी)",
            "description": "मॉड्यूलर कंपोनेंट संरचनाओं का उपयोग करके एक सम्मेलन कार्यक्रम मंच के लिए UI और UX इको-सिस्टम विकसित किया।"
          }
        }
      },
      "contact": {
        "title": "संपर्क करें",
        "subtitle": "04. आगे क्या?",
        "description": "चुनिंदा फ्रीलांस अवसरों के लिए उपलब्ध। कोई रोमांचक परियोजना है जिसमें आपको मदद चाहिए? मुझे एक ईमेल भेजें।",
        "namePlaceholder": "नाम",
        "emailPlaceholder": "ईमेल",
        "messagePlaceholder": "संदेश",
        "submitButton": "मुझे संदेश भेजें",
        "sending": "भेजा जा रहा है...",
        "sent": "भेज दिया!"
      },
      "footer": {
        "rights": "सर्वाधिकार सुरक्षित।"
      }
    }
  },
  fr: {
    translation: {
      "nav": {
        "home": "// accueil",
        "expertise": "// expertise",
        "work": "// travaux",
        "experience": "// expérience",
        "contact": "// contact"
      },
      "hero": {
        "greeting": "Bonjour, je m'appelle",
        "title": "Web Demon.",
        "subtitle": "Ingénieur Logiciel,\nDéveloppeur Front-end & App.",
        "description": "Je suis un développeur dévoué à la création de grandes expériences web axées sur React, Laravel et React Native, basé au Nigeria."
      },
      "expertise": {
        "title": "Mon Expertise",
        "items": {
          "software": {
            "title": "Développement Logiciel",
            "description": "Expérimenté en programmation fonctionnelle et POO : PHP, Laravel, GoLang.",
            "details": "J'ai une solide base en principes d'informatique, avec une vaste expérience dans les paradigmes de programmation fonctionnelle et orientée objet. Mon parcours a commencé avec PHP et Laravel, où j'ai appris l'importance d'un code propre et maintenable. Au fil des ans, j'ai élargi mes compétences pour inclure des langages modernes comme React Native et TypeScript, me permettant de construire des applications robustes sur diverses plateformes."
          },
          "frontend": {
            "title": "Développement Frontend",
            "description": "Passionné par UI/UX. Plus de 2 ans d'expérience en développement avec HTML, CSS, JS, TailwindCSS, React et frameworks NextJS.",
            "details": "Le développement frontend est là où la créativité rencontre la logique. Je me spécialise dans la construction d'interfaces utilisateur au pixel près qui sont non seulement visuellement attrayantes mais aussi très performantes. Mon expertise réside dans l'écosystème React, y compris Next.js pour le rendu côté serveur et la génération de sites statiques. Je porte une attention particulière à l'accessibilité et à la réactivité, en veillant à ce que chaque utilisateur ait une expérience fluide."
          },
          "mobile": {
            "title": "Développement React Native",
            "description": "Compétent dans le développement d'applications mobiles hybrides et de solutions multiplateformes utilisant le framework React Native.",
            "details": "React Native a révolutionné le développement mobile multiplateforme, et je l'ai pleinement adopté. J'ai livré avec succès plusieurs applications de qualité production pour Android et iOS en utilisant une seule base de code. Mon expérience comprend la gestion d'état avec Bloc et Provider, l'intégration d'API natives et l'optimisation des performances de l'application pour une sensation native."
          }
        }
      },
      "work": {
        "title": "Mes Travaux"
      },
      "experience": {
        "title": "Expérience Professionnelle",
        "present": "Présent",
        "items": {
          "projectx": {
            "role": "Co-Fondateur",
            "company": "ProjectX",
            "period": "2024 - Présent",
            "location": "San Francisco, États-Unis",
            "description": "Co-fondé ProjectX, gérant l'infrastructure technique de bout en bout, y compris l'architecture serveur et le développement de pipelines d'automatisation."
          },
          "accessence": {
            "role": "Développeur Frontend",
            "company": "Accessence",
            "period": "2022 - 2024",
            "location": "Owerri, Nigeria",
            "description": "Dirigé une équipe frontend pour concevoir et développer des solutions Travel Tech B2C et B2B robustes, utilisant React/Next.js et React Native."
          },
          "freelancer": {
            "role": "Développeur Web",
            "company": "Freelancer",
            "period": "2022 - 2025",
            "location": "À distance (Owerri)",
            "description": "Développé l'écosystème UI et UX pour une plateforme d'événements de conférence utilisant des structures de composants modulaires."
          }
        }
      },
      "contact": {
        "title": "Contactez-moi",
        "subtitle": "04. Et Ensuite?",
        "description": "Disponible pour des opportunités freelance sélectionnées. Vous avez un projet passionnant pour lequel vous avez besoin d'aide? Envoyez-moi un email.",
        "namePlaceholder": "Nom",
        "emailPlaceholder": "Email",
        "messagePlaceholder": "Message",
        "submitButton": "Envoyez-moi un message",
        "sending": "Envoi en cours...",
        "sent": "Envoyé!"
      },
      "footer": {
        "rights": "Tous droits réservés."
      }
    }
  },
  de: {
    translation: {
      "nav": {
        "home": "// startseite",
        "expertise": "// expertise",
        "work": "// arbeit",
        "experience": "// erfahrung",
        "contact": "// kontakt"
      },
      "hero": {
        "greeting": "Hallo, mein Name ist",
        "title": "Web Demon.",
        "subtitle": "Softwareingenieur,\nFrontend- & App-Entwickler.",
        "description": "Ich bin ein Entwickler, der sich der Erstellung großartiger Web-Erlebnisse mit Fokus auf React, Laravel und React Native widmet, ansässig in Nigeria."
      },
      "expertise": {
        "title": "Meine Expertise",
        "items": {
          "software": {
            "title": "Softwareentwicklung",
            "description": "Erfahren in funktionaler und OOP-Programmierung: PHP, Laravel, GoLang.",
            "details": "Ich habe eine solide Grundlage in Informatikprinzipien mit umfangreicher Erfahrung in funktionalen und objektorientierten Programmierparadigmen. Meine Reise begann mit PHP und Laravel, wo ich die Bedeutung von sauberem, wartbarem Code lernte. Im Laufe der Jahre habe ich meine Fähigkeiten um moderne Sprachen wie React Native und TypeScript erweitert, was es mir ermöglicht, robuste Anwendungen auf verschiedenen Plattformen zu erstellen."
          },
          "frontend": {
            "title": "Frontend-Entwicklung",
            "description": "Leidenschaftlich für UI/UX. Über 2 Jahre Entwicklungserfahrung in HTML, CSS, JS, TailwindCSS, React und NextJS-Frameworks.",
            "details": "Frontend-Entwicklung ist dort, wo Kreativität auf Logik trifft. Ich spezialisiere mich auf den Aufbau pixelgenauer Benutzeroberflächen, die nicht nur visuell ansprechend, sondern auch hochperformant sind. Meine Expertise liegt im React-Ökosystem, einschließlich Next.js für serverseitiges Rendering und statische Site-Generierung. Ich achte sehr auf Barrierefreiheit und Responsivität und stelle sicher, dass jeder Benutzer ein nahtloses Erlebnis hat."
          },
          "mobile": {
            "title": "React Native-Entwicklung",
            "description": "Geschickt in der Entwicklung hybrider mobiler Apps und plattformübergreifender Lösungen mit dem React Native-Framework.",
            "details": "React Native hat die plattformübergreifende mobile Entwicklung revolutioniert, und ich habe es vollständig angenommen. Ich habe erfolgreich mehrere produktionsreife Anwendungen für Android und iOS mit einer einzigen Codebasis geliefert. Meine Erfahrung umfasst State Management mit Bloc und Provider, Integration nativer APIs und Optimierung der App-Leistung für ein natives Gefühl."
          }
        }
      },
      "work": {
        "title": "Meine Arbeit"
      },
      "experience": {
        "title": "Berufserfahrung",
        "present": "Gegenwart",
        "items": {
          "projectx": {
            "role": "Mitbegründer",
            "company": "ProjectX",
            "period": "2024 - Gegenwart",
            "location": "San Francisco, USA",
            "description": "Mitbegründet ProjectX, Verwaltung der End-to-End-Technologieinfrastruktur, einschließlich Serverarchitektur und Entwicklung von Automatisierungs-Pipelines."
          },
          "accessence": {
            "role": "Frontend-Entwickler",
            "company": "Accessence",
            "period": "2022 - 2024",
            "location": "Owerri, Nigeria",
            "description": "Leitete ein Frontend-Team zur Gestaltung und Entwicklung robuster B2C- und B2B-Travel-Tech-Lösungen unter Verwendung von React/Next.js und React Native."
          },
          "freelancer": {
            "role": "Webentwickler",
            "company": "Freelancer",
            "period": "2022 - 2025",
            "location": "Remote (Owerri)",
            "description": "Entwickelte das UI- und UX-Ökosystem für eine Konferenz-Event-Plattform unter Verwendung modularer Komponentenstrukturen."
          }
        }
      },
      "contact": {
        "title": "Kontakt aufnehmen",
        "subtitle": "04. Was Kommt Als Nächstes?",
        "description": "Verfügbar für ausgewählte Freelance-Möglichkeiten. Haben Sie ein spannendes Projekt, bei dem Sie Hilfe benötigen? Senden Sie mir eine E-Mail.",
        "namePlaceholder": "Name",
        "emailPlaceholder": "E-Mail",
        "messagePlaceholder": "Nachricht",
        "submitButton": "Schreib mir eine Nachricht",
        "sending": "Wird gesendet...",
        "sent": "Gesendet!"
      },
      "footer": {
        "rights": "Alle Rechte vorbehalten."
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
