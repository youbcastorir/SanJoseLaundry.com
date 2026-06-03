/* ============================================================
   SAN JOSE LAUNDRY — app.js
   - i18n (EN / ES / FR / AR)
   - Order form → WhatsApp redirect
   - Contact form
   - Scroll animations
   - Sticky navbar
   - Mobile menu
   - Smooth scroll
   ============================================================ */

'use strict';

/* ============================
   TRANSLATIONS
   ============================ */
const i18n = {
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.order': 'Order',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'nav.whatsapp': 'WhatsApp',
    'hero.badge': '✦ Free Pickup & Delivery',
    'hero.title': 'Fresh Clothes,\nDelivered to Your Door.',
    'hero.sub': 'Professional laundry & dry cleaning with same-day express options. We pick up, clean, and deliver — so you don\'t have to lift a finger.',
    'hero.cta1': 'Place an Order',
    'hero.cta2': 'Chat on WhatsApp',
    'hero.stat1': 'Happy Customers',
    'hero.stat2': 'Express Turnaround',
    'hero.stat3': 'Average Rating',
    'hero.card1': 'Wash & Fold',
    'hero.card2': 'Dry Cleaning',
    'hero.card3': 'Free Pickup',
    'hero.card4': 'Express 24h',
    'why.tag': 'Why Us',
    'why.title': 'Why Thousands Choose San Jose Laundry',
    'why.f1.title': 'Fast Service',
    'why.f1.desc': 'Same-day and 24-hour express options available. We respect your schedule.',
    'why.f2.title': 'Affordable Prices',
    'why.f2.desc': 'Transparent pricing with no hidden fees. Family and business packages save you more.',
    'why.f3.title': 'Professional Cleaning',
    'why.f3.desc': 'Premium detergents, expert garment care, and quality control on every order.',
    'why.f4.title': 'Home Pickup & Delivery',
    'why.f4.desc': 'We come to you. Schedule a pickup and get your clean laundry delivered to your door.',
    'services.tag': 'What We Offer',
    'services.title': 'Our Professional Services',
    'srv.wf': 'Wash & Fold',
    'srv.wf.desc': 'Your everyday laundry washed, dried, and neatly folded — ready to wear.',
    'srv.dc': 'Dry Cleaning',
    'srv.dc.desc': 'Expert care for suits, dresses, silk, and delicate fabrics using professional solvents.',
    'srv.ir': 'Ironing Service',
    'srv.ir.desc': 'Crisp, wrinkle-free results for shirts, trousers, uniforms, and formal wear.',
    'srv.ex': 'Express Laundry',
    'srv.ex.desc': '24-hour turnaround for urgent orders. Same-day options available on request.',
    'srv.ht': 'Hotel Laundry',
    'srv.ht.desc': 'High-volume, fast-turnaround service for hotel linens, towels, and guest garments.',
    'srv.co': 'Commercial Laundry',
    'srv.co.desc': 'Tailored solutions for restaurants, spas, gyms, and businesses of all sizes.',
    'srv.pd': 'Pickup & Delivery',
    'srv.pd.desc': 'Free pickup and delivery included with every order. We come to your address.',
    'srv.order': 'Order Now →',
    'srv.popular': 'Most Popular',
    'pricing.tag': 'Simple Pricing',
    'pricing.title': 'Choose the Right Plan',
    'pricing.sub': 'All plans include free pickup & delivery',
    'plan.basic.name': 'Basic Laundry',
    'plan.basic.f1': '✓ Up to 10 lbs',
    'plan.basic.f2': '✓ Wash & Fold',
    'plan.basic.f3': '✓ 48h Turnaround',
    'plan.basic.f4': '✓ Free Pickup',
    'plan.family.name': 'Family Package',
    'plan.family.f1': '✓ Up to 40 lbs',
    'plan.family.f2': '✓ Wash, Fold & Iron',
    'plan.family.f3': '✓ 24h Turnaround',
    'plan.family.f4': '✓ Free Pickup & Delivery',
    'plan.family.f5': '✓ Priority Scheduling',
    'plan.biz.name': 'Business Package',
    'plan.biz.f1': '✓ Unlimited Loads',
    'plan.biz.f2': '✓ All Services Included',
    'plan.biz.f3': '✓ Same-Day Express',
    'plan.biz.f4': '✓ Dedicated Account Manager',
    'plan.biz.f5': '✓ Monthly Invoicing',
    'plan.popular': 'Best Value',
    'plan.order': 'Order Now',
    'pricing.note': '💬 Need a custom quote? Chat with us on WhatsApp',
    'order.tag': 'Place Your Order',
    'order.title': 'Ready for Fresh, Clean Laundry?',
    'order.sub': 'Fill out the form and we\'ll send you a WhatsApp confirmation instantly. Free pickup included.',
    'order.s1': 'Fill the form',
    'order.s2': 'We confirm via WhatsApp',
    'order.s3': 'We pick up your laundry',
    'order.s4': 'Delivered clean to your door',
    'form.name': 'Full Name *',
    'form.phone': 'Phone Number *',
    'form.address': 'Pickup Address *',
    'form.service': 'Service Type *',
    'form.service.placeholder': '-- Select a service --',
    'form.pickup': 'Preferred Pickup Date *',
    'form.delivery': 'Preferred Delivery Date',
    'form.notes': 'Additional Notes',
    'form.submit': 'Send Order via WhatsApp',
    'form.note': 'You\'ll be redirected to WhatsApp to confirm your order.',
    'form.email': 'Email',
    'form.message': 'Message',
    'reviews.tag': 'Reviews',
    'reviews.title': 'What Our Customers Say',
    'rev1.text': '"Absolutely amazing service! My suits came back perfectly pressed and clean. The pickup was punctual and the driver was super friendly. Highly recommended!"',
    'rev2.text': '"I\'ve been using San Jose Laundry for 6 months now. The family package saves me so much time and money. My kids\' uniforms are always spotless!"',
    'rev3.text': '"We use their commercial service for our restaurant linens. Fast, reliable, and professional. They handle large volumes without any issues."',
    'rev4.text': '"Great express service! Needed shirts for a meeting the next morning and they delivered on time. Pricing is very fair for the quality you get."',
    'contact.tag': 'Get in Touch',
    'contact.title': 'Contact Us',
    'contact.wa': 'WhatsApp Us',
    'contact.email': 'Email Us',
    'contact.hours': 'Opening Hours',
    'contact.hours.val': 'Mon – Sun: 7:00 AM – 9:00 PM',
    'contact.map': 'San Jose, California',
    'contact.map.btn': 'View on Google Maps',
    'contact.send': 'Send Message',
    'footer.tagline': 'Professional laundry & dry cleaning with free pickup and delivery.',
    'footer.services': 'Services',
    'footer.company': 'Company',
    'footer.about': 'About Us',
    'footer.cta.title': 'Ready to Order?',
    'footer.cta.sub': 'Chat with us now on WhatsApp for instant booking.',
    'fab.tooltip': 'Chat with us',
    'toast.order': '✅ Redirecting to WhatsApp...',
    'toast.contact': '✅ Message sent! We\'ll get back to you soon.',
    'toast.error': '⚠️ Please fill in all required fields.',
  },

  es: {
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.pricing': 'Precios',
    'nav.order': 'Pedir',
    'nav.reviews': 'Reseñas',
    'nav.contact': 'Contacto',
    'nav.whatsapp': 'WhatsApp',
    'hero.badge': '✦ Recogida y Entrega Gratuita',
    'hero.title': 'Ropa Limpia,\nEntregada en tu Puerta.',
    'hero.sub': 'Servicio profesional de lavandería y tintorería con opciones express el mismo día. Recogemos, lavamos y entregamos.',
    'hero.cta1': 'Hacer un Pedido',
    'hero.cta2': 'Chatear en WhatsApp',
    'hero.stat1': 'Clientes Satisfechos',
    'hero.stat2': 'Entrega Express',
    'hero.stat3': 'Valoración Media',
    'hero.card1': 'Lavar y Doblar',
    'hero.card2': 'Tintorería',
    'hero.card3': 'Recogida Gratis',
    'hero.card4': 'Express 24h',
    'why.tag': 'Por Qué Nosotros',
    'why.title': 'Por Qué Miles Eligen San Jose Laundry',
    'why.f1.title': 'Servicio Rápido',
    'why.f1.desc': 'Opciones express el mismo día y en 24 horas. Respetamos tu horario.',
    'why.f2.title': 'Precios Asequibles',
    'why.f2.desc': 'Precios transparentes sin cargos ocultos. Los paquetes familiares y empresariales te ahorran más.',
    'why.f3.title': 'Limpieza Profesional',
    'why.f3.desc': 'Detergentes premium, cuidado experto de prendas y control de calidad en cada pedido.',
    'why.f4.title': 'Recogida y Entrega a Domicilio',
    'why.f4.desc': 'Vamos a tu casa. Programa una recogida y recibe tu ropa limpia en la puerta.',
    'services.tag': 'Lo Que Ofrecemos',
    'services.title': 'Nuestros Servicios Profesionales',
    'srv.wf': 'Lavar y Doblar',
    'srv.wf.desc': 'Tu ropa del día a día lavada, secada y perfectamente doblada.',
    'srv.dc': 'Tintorería',
    'srv.dc.desc': 'Cuidado experto para trajes, vestidos, seda y tejidos delicados.',
    'srv.ir': 'Servicio de Planchado',
    'srv.ir.desc': 'Resultados impecables y sin arrugas para camisas, pantalones y ropa formal.',
    'srv.ex': 'Lavandería Express',
    'srv.ex.desc': 'Entrega en 24 horas para pedidos urgentes. Opciones el mismo día bajo petición.',
    'srv.ht': 'Lavandería de Hotel',
    'srv.ht.desc': 'Servicio de alto volumen y entrega rápida para ropa de cama y toallas de hotel.',
    'srv.co': 'Lavandería Comercial',
    'srv.co.desc': 'Soluciones personalizadas para restaurantes, spas, gimnasios y empresas.',
    'srv.pd': 'Recogida y Entrega',
    'srv.pd.desc': 'Recogida y entrega gratuita incluidas en cada pedido. Vamos a tu dirección.',
    'srv.order': 'Pedir Ahora →',
    'srv.popular': 'Más Popular',
    'pricing.tag': 'Precios Sencillos',
    'pricing.title': 'Elige el Plan Adecuado',
    'pricing.sub': 'Todos los planes incluyen recogida y entrega gratuita',
    'plan.basic.name': 'Lavandería Básica',
    'plan.basic.f1': '✓ Hasta 4,5 kg',
    'plan.basic.f2': '✓ Lavar y Doblar',
    'plan.basic.f3': '✓ Entrega en 48h',
    'plan.basic.f4': '✓ Recogida Gratis',
    'plan.family.name': 'Paquete Familiar',
    'plan.family.f1': '✓ Hasta 18 kg',
    'plan.family.f2': '✓ Lavar, Doblar y Planchar',
    'plan.family.f3': '✓ Entrega en 24h',
    'plan.family.f4': '✓ Recogida y Entrega Gratis',
    'plan.family.f5': '✓ Programación Prioritaria',
    'plan.biz.name': 'Paquete Empresarial',
    'plan.biz.f1': '✓ Cargas Ilimitadas',
    'plan.biz.f2': '✓ Todos los Servicios',
    'plan.biz.f3': '✓ Express el Mismo Día',
    'plan.biz.f4': '✓ Gestor de Cuenta Dedicado',
    'plan.biz.f5': '✓ Facturación Mensual',
    'plan.popular': 'Mejor Valor',
    'plan.order': 'Pedir Ahora',
    'pricing.note': '💬 ¿Necesitas un presupuesto personalizado? Chatea con nosotros en WhatsApp',
    'order.tag': 'Haz Tu Pedido',
    'order.title': '¿Listo para Ropa Limpia y Fresca?',
    'order.sub': 'Rellena el formulario y te enviaremos una confirmación por WhatsApp al instante.',
    'order.s1': 'Rellena el formulario',
    'order.s2': 'Confirmamos por WhatsApp',
    'order.s3': 'Recogemos tu ropa',
    'order.s4': 'Te la entregamos limpia',
    'form.name': 'Nombre Completo *',
    'form.phone': 'Número de Teléfono *',
    'form.address': 'Dirección de Recogida *',
    'form.service': 'Tipo de Servicio *',
    'form.service.placeholder': '-- Selecciona un servicio --',
    'form.pickup': 'Fecha de Recogida Preferida *',
    'form.delivery': 'Fecha de Entrega Preferida',
    'form.notes': 'Notas Adicionales',
    'form.submit': 'Enviar Pedido por WhatsApp',
    'form.note': 'Serás redirigido a WhatsApp para confirmar tu pedido.',
    'form.email': 'Correo Electrónico',
    'form.message': 'Mensaje',
    'reviews.tag': 'Reseñas',
    'reviews.title': 'Lo Que Dicen Nuestros Clientes',
    'rev1.text': '"¡Servicio absolutamente increíble! Mis trajes volvieron perfectamente planchados y limpios. La recogida fue puntual y el conductor muy amable."',
    'rev2.text': '"Llevo 6 meses usando San Jose Laundry. El paquete familiar me ahorra mucho tiempo y dinero. ¡Los uniformes de mis hijos siempre impecables!"',
    'rev3.text': '"Usamos su servicio comercial para la ropa de cama de nuestro restaurante. Rápido, fiable y profesional. Manejan grandes volúmenes sin problemas."',
    'rev4.text': '"¡Gran servicio express! Necesitaba camisas para una reunión al día siguiente y las entregaron a tiempo. Los precios son muy justos."',
    'contact.tag': 'Contáctanos',
    'contact.title': 'Contacto',
    'contact.wa': 'WhatsApp',
    'contact.email': 'Correo Electrónico',
    'contact.hours': 'Horario de Apertura',
    'contact.hours.val': 'Lun – Dom: 7:00 – 21:00',
    'contact.map': 'San Jose, California',
    'contact.map.btn': 'Ver en Google Maps',
    'contact.send': 'Enviar Mensaje',
    'footer.tagline': 'Lavandería y tintorería profesional con recogida y entrega gratuita.',
    'footer.services': 'Servicios',
    'footer.company': 'Empresa',
    'footer.about': 'Sobre Nosotros',
    'footer.cta.title': '¿Listo para Pedir?',
    'footer.cta.sub': 'Chatea con nosotros en WhatsApp para reservar al instante.',
    'fab.tooltip': 'Chatea con nosotros',
    'toast.order': '✅ Redirigiendo a WhatsApp...',
    'toast.contact': '✅ ¡Mensaje enviado! Te responderemos pronto.',
    'toast.error': '⚠️ Por favor completa todos los campos requeridos.',
  },

  fr: {
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.pricing': 'Tarifs',
    'nav.order': 'Commander',
    'nav.reviews': 'Avis',
    'nav.contact': 'Contact',
    'nav.whatsapp': 'WhatsApp',
    'hero.badge': '✦ Collecte & Livraison Gratuite',
    'hero.title': 'Vêtements Propres,\nLivrés Chez Vous.',
    'hero.sub': 'Service professionnel de laverie et pressing avec options express le jour même. Nous récupérons, nettoyons et livrons.',
    'hero.cta1': 'Passer une Commande',
    'hero.cta2': 'Chatter sur WhatsApp',
    'hero.stat1': 'Clients Satisfaits',
    'hero.stat2': 'Livraison Express',
    'hero.stat3': 'Note Moyenne',
    'hero.card1': 'Laver & Plier',
    'hero.card2': 'Pressing',
    'hero.card3': 'Collecte Gratuite',
    'hero.card4': 'Express 24h',
    'why.tag': 'Pourquoi Nous',
    'why.title': 'Pourquoi Des Milliers Choisissent San Jose Laundry',
    'why.f1.title': 'Service Rapide',
    'why.f1.desc': 'Options express le jour même et en 24h disponibles. Nous respectons votre emploi du temps.',
    'why.f2.title': 'Prix Abordables',
    'why.f2.desc': 'Tarification transparente sans frais cachés. Forfaits famille et entreprise pour plus d\'économies.',
    'why.f3.title': 'Nettoyage Professionnel',
    'why.f3.desc': 'Détergents premium, soin expert des vêtements et contrôle qualité sur chaque commande.',
    'why.f4.title': 'Collecte & Livraison à Domicile',
    'why.f4.desc': 'Nous venons chez vous. Planifiez une collecte et recevez votre linge propre à la porte.',
    'services.tag': 'Ce Que Nous Offrons',
    'services.title': 'Nos Services Professionnels',
    'srv.wf': 'Laver & Plier',
    'srv.wf.desc': 'Votre linge quotidien lavé, séché et soigneusement plié — prêt à porter.',
    'srv.dc': 'Pressing',
    'srv.dc.desc': 'Soin expert pour costumes, robes, soie et tissus délicats avec solvants professionnels.',
    'srv.ir': 'Service de Repassage',
    'srv.ir.desc': 'Résultats nets et sans plis pour chemises, pantalons, uniformes et tenue formelle.',
    'srv.ex': 'Laverie Express',
    'srv.ex.desc': 'Délai de 24h pour les commandes urgentes. Options le jour même sur demande.',
    'srv.ht': 'Laverie Hôtelière',
    'srv.ht.desc': 'Service grand volume et délai rapide pour le linge et serviettes d\'hôtel.',
    'srv.co': 'Laverie Commerciale',
    'srv.co.desc': 'Solutions sur mesure pour restaurants, spas, salles de sport et entreprises.',
    'srv.pd': 'Collecte & Livraison',
    'srv.pd.desc': 'Collecte et livraison gratuites incluses dans chaque commande.',
    'srv.order': 'Commander →',
    'srv.popular': 'Plus Populaire',
    'pricing.tag': 'Tarifs Simples',
    'pricing.title': 'Choisissez le Bon Forfait',
    'pricing.sub': 'Tous les forfaits incluent collecte & livraison gratuites',
    'plan.basic.name': 'Laverie Basique',
    'plan.basic.f1': '✓ Jusqu\'à 4,5 kg',
    'plan.basic.f2': '✓ Laver & Plier',
    'plan.basic.f3': '✓ Délai 48h',
    'plan.basic.f4': '✓ Collecte Gratuite',
    'plan.family.name': 'Forfait Famille',
    'plan.family.f1': '✓ Jusqu\'à 18 kg',
    'plan.family.f2': '✓ Laver, Plier & Repasser',
    'plan.family.f3': '✓ Délai 24h',
    'plan.family.f4': '✓ Collecte & Livraison Gratuites',
    'plan.family.f5': '✓ Planification Prioritaire',
    'plan.biz.name': 'Forfait Entreprise',
    'plan.biz.f1': '✓ Charges Illimitées',
    'plan.biz.f2': '✓ Tous les Services',
    'plan.biz.f3': '✓ Express le Jour Même',
    'plan.biz.f4': '✓ Gestionnaire de Compte Dédié',
    'plan.biz.f5': '✓ Facturation Mensuelle',
    'plan.popular': 'Meilleur Rapport Qualité-Prix',
    'plan.order': 'Commander',
    'pricing.note': '💬 Besoin d\'un devis personnalisé ? Chattez avec nous sur WhatsApp',
    'order.tag': 'Passer Votre Commande',
    'order.title': 'Prêt pour du Linge Frais et Propre ?',
    'order.sub': 'Remplissez le formulaire et nous vous enverrons une confirmation WhatsApp instantanément.',
    'order.s1': 'Remplissez le formulaire',
    'order.s2': 'Nous confirmons par WhatsApp',
    'order.s3': 'Nous récupérons votre linge',
    'order.s4': 'Livré propre chez vous',
    'form.name': 'Nom Complet *',
    'form.phone': 'Numéro de Téléphone *',
    'form.address': 'Adresse de Collecte *',
    'form.service': 'Type de Service *',
    'form.service.placeholder': '-- Sélectionnez un service --',
    'form.pickup': 'Date de Collecte Préférée *',
    'form.delivery': 'Date de Livraison Préférée',
    'form.notes': 'Notes Supplémentaires',
    'form.submit': 'Envoyer la Commande via WhatsApp',
    'form.note': 'Vous serez redirigé vers WhatsApp pour confirmer votre commande.',
    'form.email': 'E-mail',
    'form.message': 'Message',
    'reviews.tag': 'Avis',
    'reviews.title': 'Ce Que Disent Nos Clients',
    'rev1.text': '"Service absolument incroyable ! Mes costumes sont revenus parfaitement repassés et propres. La collecte était ponctuelle et le livreur très sympathique."',
    'rev2.text': '"J\'utilise San Jose Laundry depuis 6 mois. Le forfait famille me fait gagner tellement de temps et d\'argent. Les uniformes de mes enfants sont toujours impeccables !"',
    'rev3.text': '"Nous utilisons leur service commercial pour le linge de notre restaurant. Rapide, fiable et professionnel."',
    'rev4.text': '"Super service express ! J\'avais besoin de chemises pour une réunion le lendemain et ils ont livré à temps."',
    'contact.tag': 'Contactez-nous',
    'contact.title': 'Contact',
    'contact.wa': 'WhatsApp',
    'contact.email': 'E-mail',
    'contact.hours': 'Horaires d\'Ouverture',
    'contact.hours.val': 'Lun – Dim : 7h00 – 21h00',
    'contact.map': 'San Jose, Californie',
    'contact.map.btn': 'Voir sur Google Maps',
    'contact.send': 'Envoyer le Message',
    'footer.tagline': 'Laverie et pressing professionnels avec collecte et livraison gratuites.',
    'footer.services': 'Services',
    'footer.company': 'Entreprise',
    'footer.about': 'À Propos',
    'footer.cta.title': 'Prêt à Commander ?',
    'footer.cta.sub': 'Chattez avec nous sur WhatsApp pour réserver instantanément.',
    'fab.tooltip': 'Chattez avec nous',
    'toast.order': '✅ Redirection vers WhatsApp...',
    'toast.contact': '✅ Message envoyé ! Nous vous répondrons bientôt.',
    'toast.error': '⚠️ Veuillez remplir tous les champs obligatoires.',
  },

  ar: {
    'nav.home': 'الرئيسية',
    'nav.services': 'الخدمات',
    'nav.pricing': 'الأسعار',
    'nav.order': 'اطلب الآن',
    'nav.reviews': 'التقييمات',
    'nav.contact': 'اتصل بنا',
    'nav.whatsapp': 'واتساب',
    'hero.badge': '✦ استلام وتوصيل مجاني',
    'hero.title': 'ملابس نظيفة\nتُوصَّل إلى بابك.',
    'hero.sub': 'خدمة غسيل ملابس احترافية وتنظيف جاف مع خيارات إكسبريس في نفس اليوم. نستلم ونغسل ونوصل.',
    'hero.cta1': 'اطلب الآن',
    'hero.cta2': 'تحدث عبر واتساب',
    'hero.stat1': 'عميل سعيد',
    'hero.stat2': 'توصيل إكسبريس',
    'hero.stat3': 'متوسط التقييم',
    'hero.card1': 'غسيل وطي',
    'hero.card2': 'تنظيف جاف',
    'hero.card3': 'استلام مجاني',
    'hero.card4': 'إكسبريس 24 ساعة',
    'why.tag': 'لماذا نحن',
    'why.title': 'لماذا يختارنا الآلاف',
    'why.f1.title': 'خدمة سريعة',
    'why.f1.desc': 'خيارات إكسبريس في نفس اليوم وخلال 24 ساعة. نحترم جدولك.',
    'why.f2.title': 'أسعار معقولة',
    'why.f2.desc': 'أسعار شفافة بدون رسوم خفية. باقات عائلية وتجارية توفر لك أكثر.',
    'why.f3.title': 'تنظيف احترافي',
    'why.f3.desc': 'منظفات عالية الجودة ورعاية خبيرة للملابس وضبط جودة لكل طلب.',
    'why.f4.title': 'استلام وتوصيل للمنزل',
    'why.f4.desc': 'نأتي إليك. احجز موعد استلام واستلم ملابسك النظيفة على بابك.',
    'services.tag': 'ما نقدمه',
    'services.title': 'خدماتنا الاحترافية',
    'srv.wf': 'غسيل وطي',
    'srv.wf.desc': 'ملابسك اليومية مغسولة ومجففة ومطوية بعناية - جاهزة للارتداء.',
    'srv.dc': 'تنظيف جاف',
    'srv.dc.desc': 'رعاية خبيرة للبدلات والفساتين والحرير والأقمشة الرقيقة.',
    'srv.ir': 'خدمة الكي',
    'srv.ir.desc': 'نتائج مثالية وخالية من التجاعيد للقمصان والبناطيل والملابس الرسمية.',
    'srv.ex': 'غسيل إكسبريس',
    'srv.ex.desc': 'توصيل خلال 24 ساعة للطلبات العاجلة. خيارات نفس اليوم عند الطلب.',
    'srv.ht': 'غسيل فنادق',
    'srv.ht.desc': 'خدمة كميات كبيرة بتسليم سريع لبياضات الفنادق والمناشف.',
    'srv.co': 'غسيل تجاري',
    'srv.co.desc': 'حلول مخصصة للمطاعم والمنتجعات والصالات الرياضية والشركات.',
    'srv.pd': 'استلام وتوصيل',
    'srv.pd.desc': 'استلام وتوصيل مجاني مع كل طلب. نأتي إلى عنوانك.',
    'srv.order': 'اطلب الآن ←',
    'srv.popular': 'الأكثر طلباً',
    'pricing.tag': 'أسعار بسيطة',
    'pricing.title': 'اختر الباقة المناسبة',
    'pricing.sub': 'جميع الباقات تشمل استلام وتوصيل مجاني',
    'plan.basic.name': 'غسيل أساسي',
    'plan.basic.f1': '✓ حتى 4.5 كغ',
    'plan.basic.f2': '✓ غسيل وطي',
    'plan.basic.f3': '✓ تسليم خلال 48 ساعة',
    'plan.basic.f4': '✓ استلام مجاني',
    'plan.family.name': 'الباقة العائلية',
    'plan.family.f1': '✓ حتى 18 كغ',
    'plan.family.f2': '✓ غسيل وطي وكي',
    'plan.family.f3': '✓ تسليم خلال 24 ساعة',
    'plan.family.f4': '✓ استلام وتوصيل مجاني',
    'plan.family.f5': '✓ جدولة ذات أولوية',
    'plan.biz.name': 'الباقة التجارية',
    'plan.biz.f1': '✓ أحمال غير محدودة',
    'plan.biz.f2': '✓ جميع الخدمات مشمولة',
    'plan.biz.f3': '✓ إكسبريس نفس اليوم',
    'plan.biz.f4': '✓ مدير حساب مخصص',
    'plan.biz.f5': '✓ فوترة شهرية',
    'plan.popular': 'أفضل قيمة',
    'plan.order': 'اطلب الآن',
    'pricing.note': '💬 تريد عرض سعر مخصص؟ تحدث معنا على واتساب',
    'order.tag': 'قدم طلبك',
    'order.title': 'مستعد لملابس نظيفة وطازجة؟',
    'order.sub': 'املأ النموذج وسنرسل لك تأكيداً فورياً عبر واتساب. الاستلام مجاني.',
    'order.s1': 'املأ النموذج',
    'order.s2': 'نؤكد عبر واتساب',
    'order.s3': 'نستلم ملابسك',
    'order.s4': 'توصيل نظيف على بابك',
    'form.name': 'الاسم الكامل *',
    'form.phone': 'رقم الهاتف *',
    'form.address': 'عنوان الاستلام *',
    'form.service': 'نوع الخدمة *',
    'form.service.placeholder': '-- اختر خدمة --',
    'form.pickup': 'تاريخ الاستلام المفضل *',
    'form.delivery': 'تاريخ التوصيل المفضل',
    'form.notes': 'ملاحظات إضافية',
    'form.submit': 'إرسال الطلب عبر واتساب',
    'form.note': 'سيتم توجيهك إلى واتساب لتأكيد طلبك.',
    'form.email': 'البريد الإلكتروني',
    'form.message': 'الرسالة',
    'reviews.tag': 'التقييمات',
    'reviews.title': 'ماذا يقول عملاؤنا',
    'rev1.text': '"خدمة رائعة تماماً! بدلاتي عادت مكوية ونظيفة بشكل مثالي. الاستلام كان في الوقت المحدد والسائق ودود جداً. أنصح به بشدة!"',
    'rev2.text': '"أستخدم San Jose Laundry منذ 6 أشهر. الباقة العائلية توفر لي الكثير من الوقت والمال. ملابس أطفالي دائماً نظيفة!"',
    'rev3.text': '"نستخدم خدمتهم التجارية لبياضات مطعمنا. سريع وموثوق واحترافي. يتعاملون مع الكميات الكبيرة بدون مشاكل."',
    'rev4.text': '"خدمة إكسبريس رائعة! كنت بحاجة لقمصان لاجتماع في الصباح التالي ووصلوا في الوقت المحدد. الأسعار عادلة جداً."',
    'contact.tag': 'تواصل معنا',
    'contact.title': 'اتصل بنا',
    'contact.wa': 'واتساب',
    'contact.email': 'البريد الإلكتروني',
    'contact.hours': 'ساعات العمل',
    'contact.hours.val': 'الاثنين – الأحد: 7:00 ص – 9:00 م',
    'contact.map': 'سان خوسيه، كاليفورنيا',
    'contact.map.btn': 'عرض على خرائط جوجل',
    'contact.send': 'إرسال الرسالة',
    'footer.tagline': 'غسيل ملابس احترافي وتنظيف جاف مع استلام وتوصيل مجاني.',
    'footer.services': 'الخدمات',
    'footer.company': 'الشركة',
    'footer.about': 'من نحن',
    'footer.cta.title': 'مستعد للطلب؟',
    'footer.cta.sub': 'تحدث معنا على واتساب للحجز الفوري.',
    'fab.tooltip': 'تحدث معنا',
    'toast.order': '✅ جاري التوجيه إلى واتساب...',
    'toast.contact': '✅ تم إرسال الرسالة! سنرد عليك قريباً.',
    'toast.error': '⚠️ يرجى ملء جميع الحقول المطلوبة.',
  }
};

/* ============================
   STATE
   ============================ */
let currentLang = localStorage.getItem('sj_lang') || 'en';

/* ============================
   TRANSLATE PAGE
   ============================ */
function applyTranslations(lang) {
  const t = i18n[lang];
  if (!t) return;
  currentLang = lang;

  // RTL support
  document.documentElement.lang = lang;
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        // For inputs, translate placeholder if it matches
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Update lang button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('sj_lang', lang);
}

/* ============================
   NAVBAR SCROLL
   ============================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ============================
   MOBILE MENU
   ============================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });
}

/* ============================
   LANG SWITCHER
   ============================ */
function initLangSwitcher() {
  document.getElementById('langSwitcher').addEventListener('click', e => {
    const btn = e.target.closest('.lang-btn');
    if (btn) applyTranslations(btn.dataset.lang);
  });
}

/* ============================
   SMOOTH SCROLL
   ============================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = document.getElementById('navbar').offsetHeight;
        const top = target.getBoundingClientRect().top + window.pageYOffset - navH - 8;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================
   SCROLL REVEAL
   ============================ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const targets = document.querySelectorAll(
    '.why-card, .service-card, .pricing-card, .review-card, .contact-item, .order-info, .order-form'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    observer.observe(el);
  });
}

/* ============================
   TOAST
   ============================ */
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ============================
   SET MIN DATE ON DATE INPUTS
   ============================ */
function initDateInputs() {
  const today = new Date().toISOString().split('T')[0];
  ['fpickup', 'fdelivery'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = today;
  });
}

/* ============================
   ORDER FORM → WHATSAPP
   ============================ */
function initOrderForm() {
  const form = document.getElementById('orderForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('fname').value.trim();
    const phone   = document.getElementById('fphone').value.trim();
    const address = document.getElementById('faddress').value.trim();
    const service = document.getElementById('fservice').value;
    const pickup  = document.getElementById('fpickup').value;
    const delivery = document.getElementById('fdelivery').value;
    const notes   = document.getElementById('fnotes').value.trim();

    // Validate required
    let valid = true;
    [
      { el: document.getElementById('fname'),    val: name },
      { el: document.getElementById('fphone'),   val: phone },
      { el: document.getElementById('faddress'), val: address },
      { el: document.getElementById('fservice'), val: service },
      { el: document.getElementById('fpickup'),  val: pickup },
    ].forEach(({ el, val }) => {
      if (!val) { el.classList.add('invalid'); valid = false; }
      else el.classList.remove('invalid');
    });

    if (!valid) {
      const t = i18n[currentLang];
      showToast(t['toast.error']);
      return;
    }

    // Build WhatsApp message
    const msg = [
      '🧺 *New Laundry Order — San Jose Laundry*',
      '',
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      `📍 *Address:* ${address}`,
      `🔧 *Service:* ${service}`,
      `📅 *Pickup Date:* ${pickup}`,
      delivery ? `📦 *Delivery Date:* ${delivery}` : '',
      notes ? `📝 *Notes:* ${notes}` : '',
      '',
      '_Sent from SanJoseLaundry.com_',
    ].filter(l => l !== null).join('\n');

    const t = i18n[currentLang];
    showToast(t['toast.order']);

    setTimeout(() => {
      const encoded = encodeURIComponent(msg);
      window.open(`https://wa.me/212612605737?text=${encoded}`, '_blank');
      form.reset();
    }, 700);
  });

  // Remove invalid class on input
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => el.classList.remove('invalid'));
  });
}

/* ============================
   CONTACT FORM
   ============================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const t = i18n[currentLang];
    showToast(t['toast.contact']);
    form.reset();
  });
}

/* ============================
   ACTIVE NAV LINK ON SCROLL
   ============================ */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 100;
    sections.forEach(section => {
      if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(a => a.style.fontWeight = a.getAttribute('href') === '#' + section.id ? '700' : '');
      }
    });
  }, { passive: true });
}

/* ============================
   INIT
   ============================ */
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(currentLang);
  initNavbar();
  initMobileMenu();
  initLangSwitcher();
  initSmoothScroll();
  initScrollReveal();
  initDateInputs();
  initOrderForm();
  initContactForm();
  initActiveNav();
});
