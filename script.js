// ========== PARTICLE SYSTEM ==========
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.7 ? '212,168,83' : '0,212,170';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (mouse.x !== null) {
            const dx = mouse.x - this.x, dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                this.x -= dx * 0.008;
                this.y -= dy * 0.008;
                this.opacity = Math.min(this.opacity + 0.02, 0.8);
            }
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
        ctx.fill();
    }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0,212,170,${0.06 * (1 - dist / 120)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ========== TRANSLATIONS ==========
const translations = {
    fr: {
        nav_home: "Accueil", nav_about: "À Propos", nav_specs: "Spécialisations",
        nav_services: "Services", nav_contact: "Contact", nav_rdv: "Prendre RDV",
        hero_badge: "Chirurgien Orthopédiste & Traumatologue",
        hero_subtitle: "Excellence chirurgicale et soins personnalisés au cœur d'El Jadida. Formé en France, au service de votre mobilité.",
        stat_exp: "Ans d'Expérience", stat_specs: "Spécialisations", stat_formation: "Formation Franco-Marocaine",
        hero_cta: "Prendre Rendez-vous", hero_cta2: "En Savoir Plus",
        hero_card_spec: "Orthopédie & Traumatologie", hero_scroll: "Défiler vers le bas",
        about_tag: "Parcours d'Excellence", about_title: "À Propos du Dr. Bestani",
        about_p1: "Le Dr. Mustapha Bestani est un chirurgien orthopédiste et traumatologue de renom, exerçant à El Jadida, Maroc. Fort d'une formation d'excellence acquise entre le Maroc et la France, il met son expertise au service de ses patients avec professionnalisme et humanité.",
        about_p2: "Membre de la Société Internationale de Chirurgie Orthopédique, il maîtrise les techniques chirurgicales les plus avancées, de la chirurgie prothétique à la microchirurgie de la main.",
        about_formation_title: "Formation & Diplômes",
        form_1_title: "Doctorat en Médecine", form_1_desc: "Faculté de Médecine et Pharmacie de Casablanca",
        form_2_title: "Internat — Centre Hospitalier de Valence", form_2_desc: "Rhône-Alpes, France — Service de Chirurgie Orthopédique",
        form_3_title: "Internat — Hôpitaux de Bordeaux", form_3_desc: "Formation hospitalière en chirurgie orthopédique et traumatologie",
        form_4_title: "DU Pathologie Chirurgicale de l'Appareil Locomoteur", form_4_desc: "Université de Créteil, France",
        form_5_title: "Diplômes Complémentaires", form_5_desc: "Physiologie et Médecine du Sport • Échographie de l'Appareil Locomoteur",
        affiliation: "Membre de la Société Internationale de Chirurgie Orthopédique",
        specs_tag: "Expertise Chirurgicale", specs_title: "Spécialisations",
        spec_1: "Chirurgie Prothétique", spec_1_d: "Hanche, genou, épaule — Prothèses articulaires de dernière génération",
        spec_2: "Chirurgie de la Main", spec_2_d: "Microchirurgie, nerfs périphériques, canal carpien, maladie de Dupuytren",
        spec_3: "Arthroscopie", spec_3_d: "Interventions mini-invasives pour genou, épaule, cheville et poignet",
        spec_4: "Médecine du Sport", spec_4_d: "Ligaments croisés, traumatismes sportifs, rééducation fonctionnelle",
        spec_5: "Chirurgie du Pied & Cheville", spec_5_d: "Hallux valgus, chirurgie de la cheville, pathologies du pied",
        spec_6: "Chirurgie du Rachis", spec_6_d: "Colonne vertébrale, hernies discales, pathologies rachidiennes",
        spec_7: "Chirurgie Réparatrice", spec_7_d: "Reconstruction des membres, chirurgie traumatologique complexe",
        spec_8: "Orthopédie Pédiatrique", spec_8_d: "Chirurgie orthopédique de l'enfant, corrections squelettiques",
        serv_tag: "Nos Prestations", serv_title: "Services",
        serv_1: "Consultations Orthopédiques", serv_1_d: "Diagnostic précis et plan de traitement personnalisé pour chaque patient.",
        serv_2: "Radiologie", serv_2_d: "Imagerie médicale avancée pour un diagnostic complet et fiable.",
        serv_3: "Chirurgie", serv_3_d: "Interventions chirurgicales de pointe pour fractures, articulations et prothèses.",
        serv_4: "Rééducation Post-opératoire", serv_4_d: "Suivi personnalisé et programme de rééducation pour une récupération optimale.",
        contact_tag: "Nous Joindre", contact_title: "Contact & Localisation",
        contact_cabinet: "Cabinet", contact_clinique: "Clinique", contact_tel: "Téléphone",
        contact_rdv: "Rendez-vous", contact_rdv_d: "Consultations sur rendez-vous uniquement. Appelez pour réserver votre créneau.",
        footer_desc: "Chirurgien Orthopédiste & Traumatologue — El Jadida, Maroc",
        footer_nav: "Navigation", footer_contact: "Contact", footer_rights: "Tous droits réservés.",
        hero_title_html: 'Dr. Mustapha <span class="accent">Bestani</span>'
    },
    ar: {
        nav_home: "الرئيسية", nav_about: "نبذة عنا", nav_specs: "التخصصات",
        nav_services: "خدماتنا", nav_contact: "تواصل معنا", nav_rdv: "احجز موعدك",
        hero_badge: "أخصائي جراحة العظام والمفاصل والكسور",
        hero_subtitle: "خبرة جراحية متميزة ورعاية طبية شخصية في مدينة الجديدة. تكوين أكاديمي وعملي في فرنسا، في خدمة صحتكم وحركتكم.",
        stat_exp: "سنة خبرة", stat_specs: "تخصص", stat_formation: "تكوين مغربي-فرنسي",
        hero_cta: "احجز موعدك الآن", hero_cta2: "تعرف علينا",
        hero_card_spec: "جراحة العظام والمفاصل",
        hero_scroll: "اكتشف المزيد",
        about_tag: "مسيرة تميّز", about_title: "نبذة عن الدكتور البستاني",
        about_p1: "الدكتور مصطفى البستاني طبيب جراح متخصص في جراحة العظام والمفاصل والكسور، يمارس مهنته في مدينة الجديدة بالمغرب. حاصل على تكوين طبي رفيع المستوى بين المغرب وفرنسا، ويسخّر كل خبرته وكفاءته في خدمة مرضاه بإتقان وإنسانية.",
        about_p2: "بصفته عضواً في الجمعية الدولية لجراحة العظام، فهو يتقن أحدث التقنيات الجراحية، بدءاً من تركيب المفاصل الاصطناعية وصولاً إلى جراحة اليد الدقيقة.",
        about_formation_title: "المسار الأكاديمي والشهادات",
        form_1_title: "دكتوراه في الطب", form_1_desc: "كلية الطب والصيدلة - الدار البيضاء",
        form_2_title: "إقامة طبية - مستشفى فالانس", form_2_desc: "منطقة رون ألب، فرنسا - مصلحة جراحة العظام",
        form_3_title: "إقامة طبية - مستشفيات بوردو", form_3_desc: "تكوين عملي في جراحة العظام والكسور بفرنسا",
        form_4_title: "دبلوم جامعي في الجراحة المرضية للجهاز الحركي", form_4_desc: "جامعة كريتاي - باريس، فرنسا",
        form_5_title: "شهادات إضافية", form_5_desc: "طب الرياضة والفيزيولوجيا • التصوير بالصدى للجهاز الحركي",
        affiliation: "عضو في الجمعية الدولية لجراحة العظام",
        specs_tag: "مجالات التخصص", specs_title: "تخصصاتنا الجراحية",
        spec_1: "تركيب المفاصل الاصطناعية", spec_1_d: "الورك، الركبة، الكتف - مفاصل اصطناعية من الجيل الأخير",
        spec_2: "جراحة اليد", spec_2_d: "الجراحة الدقيقة، أعصاب اليد، متلازمة النفق الرسغي، داء دوبويتران",
        spec_3: "جراحة المنظار", spec_3_d: "عمليات بأقل تدخل جراحي للركبة والكتف والكاحل والمعصم",
        spec_4: "طب الرياضة", spec_4_d: "الأربطة الصليبية، إصابات الملاعب، التأهيل الوظيفي",
        spec_5: "جراحة القدم والكاحل", spec_5_d: "انحراف إبهام القدم، جراحة الكاحل، أمراض القدم",
        spec_6: "جراحة العمود الفقري", spec_6_d: "الانزلاق الغضروفي، آلام الظهر، أمراض الفقرات",
        spec_7: "الجراحة الترميمية", spec_7_d: "إعادة بناء الأطراف، معالجة الكسور المعقدة",
        spec_8: "جراحة عظام الأطفال", spec_8_d: "تقويم العظام والمفاصل عند الأطفال",
        serv_tag: "ماذا نقدم", serv_title: "خدماتنا الطبية",
        serv_1: "الفحص والاستشارة", serv_1_d: "تشخيص دقيق ووضع خطة علاجية مناسبة لكل حالة.",
        serv_2: "التصوير الطبي", serv_2_d: "أشعة وتصوير متقدم للوصول إلى تشخيص واضح ودقيق.",
        serv_3: "العمليات الجراحية", serv_3_d: "تدخلات جراحية متطورة لعلاج الكسور والمفاصل وتركيب الأطراف الاصطناعية.",
        serv_4: "التأهيل بعد العملية", serv_4_d: "متابعة طبية شخصية وبرنامج تأهيلي لضمان التعافي الأمثل.",
        contact_tag: "كيف تصل إلينا", contact_title: "معلومات الاتصال والعنوان",
        contact_cabinet: "العيادة", contact_clinique: "المصحة", contact_tel: "الهاتف",
        contact_rdv: "المواعيد", contact_rdv_d: "الزيارة بموعد مسبق فقط. اتصلوا بنا لحجز موعدكم.",
        footer_desc: "أخصائي جراحة العظام والمفاصل والكسور — الجديدة، المغرب",
        footer_nav: "روابط سريعة", footer_contact: "تواصل معنا", footer_rights: "جميع الحقوق محفوظة.",
        hero_title_html: 'د. مصطفى <span class="accent">البستاني</span>'
    },
    en: {
        nav_home: "Home", nav_about: "About", nav_specs: "Specializations",
        nav_services: "Services", nav_contact: "Contact", nav_rdv: "Book Appointment",
        hero_badge: "Orthopedic Surgeon & Traumatologist",
        hero_subtitle: "Surgical excellence and personalized care in the heart of El Jadida. Trained in France, serving your mobility.",
        stat_exp: "Years of Experience", stat_specs: "Specializations", stat_formation: "Franco-Moroccan Training",
        hero_cta: "Book Appointment", hero_cta2: "Learn More",
        hero_card_spec: "Orthopedics & Traumatology", hero_scroll: "Scroll down",
        about_tag: "Path of Excellence", about_title: "About Dr. Bestani",
        about_p1: "Dr. Mustapha Bestani is a renowned orthopedic surgeon and traumatologist practicing in El Jadida, Morocco. With an excellent education acquired between Morocco and France, he puts his expertise at the service of his patients with professionalism and humanity.",
        about_p2: "Member of the International Society of Orthopedic Surgery, he masters the most advanced surgical techniques, from prosthetic surgery to microsurgery of the hand.",
        about_formation_title: "Education & Degrees",
        form_1_title: "Medical Doctorate", form_1_desc: "Faculty of Medicine and Pharmacy of Casablanca",
        form_2_title: "Internship — Valence Hospital Center", form_2_desc: "Rhône-Alpes, France — Orthopedic Surgery Department",
        form_3_title: "Internship — Bordeaux Hospitals", form_3_desc: "Hospital training in orthopedic surgery and traumatology",
        form_4_title: "University Diploma in Surgical Pathology of the Locomotor System", form_4_desc: "University of Créteil, France",
        form_5_title: "Additional Diplomas", form_5_desc: "Sports Physiology & Medicine • Musculoskeletal Ultrasound",
        affiliation: "Member of the International Society of Orthopedic Surgery",
        specs_tag: "Surgical Expertise", specs_title: "Specializations",
        spec_1: "Prosthetic Surgery", spec_1_d: "Hip, knee, shoulder — Latest generation joint prostheses",
        spec_2: "Hand Surgery", spec_2_d: "Microsurgery, peripheral nerves, carpal tunnel, Dupuytren's disease",
        spec_3: "Arthroscopy", spec_3_d: "Minimally invasive procedures for knee, shoulder, ankle and wrist",
        spec_4: "Sports Medicine", spec_4_d: "Cruciate ligaments, sports injuries, functional rehabilitation",
        spec_5: "Foot & Ankle Surgery", spec_5_d: "Hallux valgus, ankle surgery, foot pathologies",
        spec_6: "Spine Surgery", spec_6_d: "Spine, herniated discs, spinal pathologies",
        spec_7: "Reconstructive Surgery", spec_7_d: "Limb reconstruction, complex traumatological surgery",
        spec_8: "Pediatric Orthopedics", spec_8_d: "Children's orthopedic surgery, skeletal corrections",
        serv_tag: "Our Services", serv_title: "Services",
        serv_1: "Orthopedic Consultations", serv_1_d: "Precise diagnosis and personalized treatment plan for each patient.",
        serv_2: "Radiology", serv_2_d: "Advanced medical imaging for a complete and reliable diagnosis.",
        serv_3: "Surgery", serv_3_d: "Cutting-edge surgical procedures for fractures, joints and prostheses.",
        serv_4: "Post-operative Rehabilitation", serv_4_d: "Personalized follow-up and rehabilitation program for optimal recovery.",
        contact_tag: "Get in Touch", contact_title: "Contact & Location",
        contact_cabinet: "Office", contact_clinique: "Clinic", contact_tel: "Phone",
        contact_rdv: "Appointments", contact_rdv_d: "By appointment only. Call to book your slot.",
        footer_desc: "Orthopedic Surgeon & Traumatologist — El Jadida, Morocco",
        footer_nav: "Navigation", footer_contact: "Contact", footer_rights: "All rights reserved.",
        hero_title_html: 'Dr. Mustapha <span class="accent">Bestani</span>'
    },
    es: {
        nav_home: "Inicio", nav_about: "Acerca de", nav_specs: "Especializaciones",
        nav_services: "Servicios", nav_contact: "Contacto", nav_rdv: "Pedir Cita",
        hero_badge: "Cirujano Ortopédico & Traumatólogo",
        hero_subtitle: "Excelencia quirúrgica y atención personalizada en el corazón de El Jadida. Formado en Francia, al servicio de su movilidad.",
        stat_exp: "Años de Experiencia", stat_specs: "Especializaciones", stat_formation: "Formación Franco-Marroquí",
        hero_cta: "Pedir Cita", hero_cta2: "Saber Más",
        hero_card_spec: "Ortopedia & Traumatología", hero_scroll: "Desplazar hacia abajo",
        about_tag: "Trayectoria de Excelencia", about_title: "Sobre el Dr. Bestani",
        about_p1: "El Dr. Mustapha Bestani es un reconocido cirujano ortopédico y traumatólogo que ejerce en El Jadida, Marruecos. Con una formación de excelencia adquirida entre Marruecos y Francia, pone su experiencia al servicio de sus pacientes con profesionalismo y humanidad.",
        about_p2: "Miembro de la Sociedad Internacional de Cirugía Ortopédica, domina las técnicas quirúrgicas más avanzadas, desde la cirugía protésica hasta la microcirugía de la mano.",
        about_formation_title: "Formación y Diplomas",
        form_1_title: "Doctorado en Medicina", form_1_desc: "Facultad de Medicina y Farmacia de Casablanca",
        form_2_title: "Internado — Centro Hospitalario de Valence", form_2_desc: "Ródano-Alpes, Francia — Servicio de Cirugía Ortopédica",
        form_3_title: "Internado — Hospitales de Burdeos", form_3_desc: "Formación hospitalaria en cirugía ortopédica y traumatología",
        form_4_title: "DU Patología Quirúrgica del Aparato Locomotor", form_4_desc: "Universidad de Créteil, Francia",
        form_5_title: "Diplomas Complementarios", form_5_desc: "Fisiología y Medicina Deportiva • Ecografía del Aparato Locomotor",
        affiliation: "Miembro de la Sociedad Internacional de Cirugía Ortopédica",
        specs_tag: "Experiencia Quirúrgica", specs_title: "Especializaciones",
        spec_1: "Cirugía Protésica", spec_1_d: "Cadera, rodilla, hombro — Prótesis articulares de última generación",
        spec_2: "Cirugía de la Mano", spec_2_d: "Microcirugía, nervios periféricos, túnel carpiano, enfermedad de Dupuytren",
        spec_3: "Artroscopia", spec_3_d: "Intervenciones mínimamente invasivas para rodilla, hombro, tobillo y muñeca",
        spec_4: "Medicina Deportiva", spec_4_d: "Ligamentos cruzados, traumatismos deportivos, rehabilitación funcional",
        spec_5: "Cirugía de Pie y Tobillo", spec_5_d: "Hallux valgus, cirugía de tobillo, patologías del pie",
        spec_6: "Cirugía de Columna", spec_6_d: "Columna vertebral, hernias discales, patologías raquídeas",
        spec_7: "Cirugía Reconstructiva", spec_7_d: "Reconstrucción de miembros, cirugía traumatológica compleja",
        spec_8: "Ortopedia Pediátrica", spec_8_d: "Cirugía ortopédica infantil, correcciones esqueléticas",
        serv_tag: "Nuestros Servicios", serv_title: "Servicios",
        serv_1: "Consultas Ortopédicas", serv_1_d: "Diagnóstico preciso y plan de tratamiento personalizado para cada paciente.",
        serv_2: "Radiología", serv_2_d: "Imagen médica avanzada para un diagnóstico completo y fiable.",
        serv_3: "Cirugía", serv_3_d: "Intervenciones quirúrgicas de vanguardia para fracturas, articulaciones y prótesis.",
        serv_4: "Rehabilitación Postoperatoria", serv_4_d: "Seguimiento personalizado y programa de rehabilitación para una recuperación óptima.",
        contact_tag: "Contáctenos", contact_title: "Contacto y Ubicación",
        contact_cabinet: "Consultorio", contact_clinique: "Clínica", contact_tel: "Teléfono",
        contact_rdv: "Citas", contact_rdv_d: "Consultas solo con cita previa. Llame para reservar su horario.",
        footer_desc: "Cirujano Ortopédico & Traumatólogo — El Jadida, Marruecos",
        footer_nav: "Navegación", footer_contact: "Contacto", footer_rights: "Todos los derechos reservados.",
        hero_title_html: 'Dr. Mustapha <span class="accent">Bestani</span>'
    },
    de: {
        nav_home: "Startseite", nav_about: "Über uns", nav_specs: "Spezialisierungen",
        nav_services: "Leistungen", nav_contact: "Kontakt", nav_rdv: "Termin buchen",
        hero_badge: "Orthopädischer Chirurg & Traumatologe",
        hero_subtitle: "Chirurgische Exzellenz und personalisierte Betreuung im Herzen von El Jadida. In Frankreich ausgebildet, im Dienste Ihrer Mobilität.",
        stat_exp: "Jahre Erfahrung", stat_specs: "Spezialisierungen", stat_formation: "Französisch-Marokkanische Ausbildung",
        hero_cta: "Termin buchen", hero_cta2: "Mehr erfahren",
        hero_card_spec: "Orthopädie & Traumatologie", hero_scroll: "Nach unten scrollen",
        about_tag: "Weg der Exzellenz", about_title: "Über Dr. Bestani",
        about_p1: "Dr. Mustapha Bestani ist ein renommierter orthopädischer Chirurg und Traumatologe in El Jadida, Marokko. Mit einer exzellenten Ausbildung zwischen Marokko und Frankreich stellt er seine Expertise professionell und menschlich in den Dienst seiner Patienten.",
        about_p2: "Als Mitglied der Internationalen Gesellschaft für Orthopädische Chirurgie beherrscht er die fortschrittlichsten chirurgischen Techniken, von der Prothesenchirurgie bis zur Mikrochirurgie der Hand.",
        about_formation_title: "Ausbildung & Abschlüsse",
        form_1_title: "Doktorat der Medizin", form_1_desc: "Medizinische und Pharmazeutische Fakultät Casablanca",
        form_2_title: "Facharztausbildung — Krankenhaus Valence", form_2_desc: "Rhône-Alpes, Frankreich — Abteilung für Orthopädische Chirurgie",
        form_3_title: "Facharztausbildung — Krankenhäuser Bordeaux", form_3_desc: "Klinische Ausbildung in orthopädischer Chirurgie und Traumatologie",
        form_4_title: "Universitätsdiplom Chirurgische Pathologie des Bewegungsapparates", form_4_desc: "Universität Créteil, Frankreich",
        form_5_title: "Zusätzliche Diplome", form_5_desc: "Sportphysiologie & -medizin • Ultraschall des Bewegungsapparates",
        affiliation: "Mitglied der Internationalen Gesellschaft für Orthopädische Chirurgie",
        specs_tag: "Chirurgische Expertise", specs_title: "Spezialisierungen",
        spec_1: "Prothesenchirurgie", spec_1_d: "Hüfte, Knie, Schulter — Gelenkprothesen der neuesten Generation",
        spec_2: "Handchirurgie", spec_2_d: "Mikrochirurgie, periphere Nerven, Karpaltunnelsyndrom, Dupuytren-Kontraktur",
        spec_3: "Arthroskopie", spec_3_d: "Minimal-invasive Eingriffe an Knie, Schulter, Sprunggelenk und Handgelenk",
        spec_4: "Sportmedizin", spec_4_d: "Kreuzbänder, Sportverletzungen, funktionelle Rehabilitation",
        spec_5: "Fuß- & Sprunggelenkchirurgie", spec_5_d: "Hallux valgus, Sprunggelenkchirurgie, Fußpathologien",
        spec_6: "Wirbelsäulenchirurgie", spec_6_d: "Wirbelsäule, Bandscheibenvorfälle, Wirbelsäulenpathologien",
        spec_7: "Rekonstruktive Chirurgie", spec_7_d: "Extremitätenrekonstruktion, komplexe Unfallchirurgie",
        spec_8: "Kinderorthopädie", spec_8_d: "Orthopädische Chirurgie bei Kindern, Skelettkorrekturen",
        serv_tag: "Unsere Leistungen", serv_title: "Leistungen",
        serv_1: "Orthopädische Beratung", serv_1_d: "Präzise Diagnose und individueller Behandlungsplan für jeden Patienten.",
        serv_2: "Radiologie", serv_2_d: "Fortschrittliche medizinische Bildgebung für eine vollständige und zuverlässige Diagnose.",
        serv_3: "Chirurgie", serv_3_d: "Modernste chirurgische Eingriffe bei Frakturen, Gelenken und Prothesen.",
        serv_4: "Postoperative Rehabilitation", serv_4_d: "Individuelle Nachsorge und Rehabilitationsprogramm für optimale Genesung.",
        contact_tag: "Kontaktieren Sie uns", contact_title: "Kontakt & Standort",
        contact_cabinet: "Praxis", contact_clinique: "Klinik", contact_tel: "Telefon",
        contact_rdv: "Termine", contact_rdv_d: "Sprechstunden nur nach Terminvereinbarung. Rufen Sie an, um Ihren Termin zu reservieren.",
        footer_desc: "Orthopädischer Chirurg & Traumatologe — El Jadida, Marokko",
        footer_nav: "Navigation", footer_contact: "Kontakt", footer_rights: "Alle Rechte vorbehalten.",
        hero_title_html: 'Dr. Mustapha <span class="accent">Bestani</span>'
    }
};

// ========== LANGUAGE SWITCHING ==========
let currentLang = 'fr';
const heroTitle = document.querySelector('.hero-title');

function setLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];
    if (!t) return;

    // RTL for Arabic
    document.documentElement.lang = lang;
    const isRTL = lang === 'ar';
    document.body.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');

    // Update hero title (special: uses innerHTML for accent span)
    if (heroTitle && t.hero_title_html) heroTitle.innerHTML = t.hero_title_html;

    // Update all i18n text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });

    // Update hero card name for Arabic
    const cardName = document.querySelector('.hero-card-info h3');
    if (cardName) cardName.textContent = isRTL ? 'د. مصطفى البستاني' : 'Dr. Mustapha Bestani';

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
let lastScrollY = 0;
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
    lastScrollY = window.scrollY;
});

// ========== HAMBURGER ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll(
    '.section-header, .about-text, .about-formation, .affiliation-banner, ' +
    '.spec-card, .service-card, .contact-card, .contact-map, .timeline-item'
);
revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger spec-cards and service-cards
    if (el.classList.contains('spec-card') || el.classList.contains('service-card')) {
        el.classList.add(`reveal-delay-${(i % 4) + 1}`);
    }
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ========== ANIMATED COUNTER ==========
function animateCounter(el, target) {
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current) + '+';
    }, 30);
}

const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            const text = entry.target.textContent;
            const num = parseInt(text);
            if (!isNaN(num)) animateCounter(entry.target, num);
        }
    });
}, { threshold: 0.5 });
statNumbers.forEach(el => counterObserver.observe(el));

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 120;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ========== TILT EFFECT ON HERO CARD ==========
const heroCard = document.querySelector('.hero-card');
if (heroCard) {
    heroCard.addEventListener('mousemove', e => {
        const rect = heroCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroCard.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    heroCard.addEventListener('mouseleave', () => {
        heroCard.style.transform = '';
    });
}
