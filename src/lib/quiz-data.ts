import { FileText, Leaf, Bike, BedDouble, Gift, BookOpenText, Users, ShieldCheck, BadgeAlert, TestTube2, Check, AlertTriangle } from "lucide-react";

type QuizOption = {
  value: string;
  label: string;
};

type CardItem = {
    icon?: React.ElementType;
    text: string;
}

type FinalCard = {
    icon: React.ElementType;
    title: string;
    items: CardItem[];
}

type RiskFactor = {
    label: string;
    value: number;
    color: string;
}

type QuizPhaseData = {
  type: 'intro' | 'question' | 'video' | 'analysis' | 'social_proof' | 'final' | 'urgency';
  question?: string;
  subQuestion?: string;
  subQuestion2?: string;
  options?: QuizOption[];
  options2?: QuizOption[];
  text?: string;
  buttonText?: string;
  videoUrl?: string;
  icon?: React.ElementType;
  testimonials?: string[];
  cards?: FinalCard[];
  paymentUrl?: string;
  subText?: string;
  imageUrl?: string;
  imageAlt?: string;
  riskFactors?: RiskFactor[];
};

export const quizPhases: { [key: number]: QuizPhaseData } = {
  1: {
    type: 'intro',
    text: '💜 Realiza este test de solo 60 segundos y descubre por qué tus piernas se sienten pesadas, hinchadas o cansadas. Al finalizar, recibirás una evaluación personalizada y podrás acceder al Método Piernas Ligeras, un protocolo natural de 14 días para desinflamar tus piernas y recuperar tu bienestar.',
    buttonText: 'Comenzar ahora',
  },
  2: {
    type: 'question',
    question: '¿Cómo sientes tus piernas actualmente?',
    options: [
      { value: 'normal', label: 'Normales y livianas' },
      { value: 'heavy', label: 'Algo pesadas al final del día' },
      { value: 'swollen', label: 'Muy hinchadas o tensas' },
      { value: 'painful', label: 'Dolorosas e inflamadas' },
    ],
  },
  3: {
    type: 'question',
    question: '¿Con qué frecuencia te incomodan tus piernas o sientes pesadez?',
    options: [
      { value: 'rarely', label: 'Rara vez' },
      { value: 'sometimes', label: 'A veces' },
      { value: 'daily', label: 'Casi todos los días' },
      { value: 'constantly', label: 'Constantemente' },
    ],
  },
  4: {
    type: 'question',
    question: '¿Sientes que la hinchazón o pesadez empeora en ciertos momentos del día (por ejemplo, al final de la tarde o después de estar mucho tiempo de pie)?',
    options: [
      { value: 'yes_improves', label: 'Sí, y mejora con el descanso' },
      { value: 'yes_constant', label: 'Sí, es casi constante' },
      { value: 'no', label: 'No, no noto cambios' },
      { value: 'not_sure', label: 'No estoy segura' },
    ],
  },
  5: {
    type: 'question',
    question: '¿Realizas algún tipo de actividad física o movimiento diario (caminar, subir escaleras, ejercicios en casa, etc.)?',
    options: [
        { value: 'very_active', label: 'Sí, soy muy activa' },
        { value: 'moderately_active', label: 'Hago algo de ejercicio' },
        { value: 'sedentary', label: 'No, soy bastante sedentaria' },
        { value: 'sometimes_active', label: 'A veces, pero no con regularidad' },
    ],
  },
  6: {
    type: 'question',
    question: '¿Tienes antecedentes familiares de mala circulación, várices o retención de líquidos?',
    options: [
        { value: 'yes', label: 'Sí, en mi familia es común' },
        { value: 'no', label: 'No, que yo sepa' },
        { value: 'not_sure', label: 'No estoy segura' },
    ],
  },
  7: {
    type: 'video',
    videoUrl: 'https://player.vimeo.com/video/1127034270?badge=0&autopause=0&player_id=0&app_id=58479',
    text: '“El Método Piernas Ligeras combina nutrición, hierbas naturales y ejercicios suaves para drenar líquidos y reducir la inflamación. En solo 14 días, cientos de mujeres notaron piernas más livianas, firmes y deshinchadas.”',
    buttonText: 'Continuar',
  },
  8: {
    type: 'question',
    question: '¿Notas alguno de los siguientes signos en tus piernas?',
    options: [
      { value: 'marks', label: 'Marcas profundas al quitarte la ropa' },
      { value: 'pain', label: 'Dolor o sensibilidad al tocar' },
      { value: 'swelling', label: 'Hinchazón visible o forma irregular' },
      { value: 'none', label: 'Ninguno de los anteriores' },
    ],
  },
  9: {
    type: 'question',
    question: '',
    subQuestion: '1️⃣ ¿Hace cuánto tiempo convives con hinchazón o pesadez?',
    options: [
      { value: 'less_6m', label: 'Menos de 6 meses' },
      { value: '6m_2y', label: 'Entre 6 meses y 2 años' },
      { value: 'more_2y', label: 'Más de 2 años' },
      { value: 'always', label: 'Desde siempre' },
    ],
    subQuestion2: '2️⃣ ¿Sigues alguna alimentación especial?',
    options2: [
        { value: 'no_diet', label: 'No, como de todo' },
        { value: 'healthy', label: 'Intento comer saludable' },
        { value: 'anti_inflammatory', label: 'Sigo una dieta antiinflamatoria' },
        { value: 'intolerances', label: 'Tengo intolerancias o alergias' },
    ]
  },
  10: {
    type: 'video',
    videoUrl: 'https://player.vimeo.com/video/1127034157?badge=0&autopause=0&player_id=0&app_id=58479',
    text: '“Soy la Dra. Camila Navarro, especialista en desinflamación. Muchas mujeres viven con piernas hinchadas sin saber la causa. Realiza este pequeño test y descubre tu nivel de inflamación y cómo eliminarlo de manera natural.”',
    buttonText: 'Continuar',
  },
  11: {
    type: 'question',
    question: 'Si pudieras ver resultados visibles en 14 días, ¿qué sería lo que más te motivaría?',
    options: [
      { value: 'lighter', label: 'Sentirme más liviana y cómoda' },
      { value: 'clothes', label: 'Poder usar mi ropa favorita' },
      { value: 'avoid_treatments', label: 'Evitar tratamientos caros' },
      { value: 'confidence', label: 'Recuperar mi confianza' },
    ],
  },
  12: {
    type: 'analysis',
    icon: TestTube2,
    text: '🧪 <b>Analizando tus respuestas...</b><br/>Estamos procesando tu información para generar tu diagnóstico personalizado. Esto puede tardar unos segundos.',
    buttonText: 'Ver resultados',
  },
  13: {
    type: 'urgency',
    icon: AlertTriangle,
    text: '<b>¡Atención! Tu diagnóstico muestra señales de riesgo.</b><br/>No actuar a tiempo puede llevar a que tus piernas se vean así. Es crucial resolver la inflamación ahora mismo para evitar consecuencias permanentes.',
    imageUrl: 'https://energiavital.shop/images/lipedema.jpg',
    imageAlt: 'Piernas con lipedema avanzado',
    buttonText: 'Entendido, quiero solucionarlo',
    riskFactors: [
        { label: 'Retención de Líquidos', value: 85, color: 'bg-yellow-500' },
        { label: 'Problemas Circulatorios', value: 78, color: 'bg-orange-500' },
        { label: 'Riesgo de Lipedema', value: 95, color: 'bg-red-600' }
    ]
  },
  14: {
    type: 'question',
    question: '¿Quieres acceder a un plan para reducir la hinchazón y la inflamación causadas por el lipedema en 14 días?',
    subText: 'En tan solo 14 días, podrás empezar a ver cómo disminuye la hinchazón y cómo tus medidas se reducen, sin dolor, medicamentos ni cirugía.',
    options: [
      { value: 'yes', label: 'Sí, quiero acceder al plan' },
      { value: 'no', label: 'No, gracias' },
    ],
  },
  15: {
    type: 'question',
    question: '¿Estás lista para dejar atrás la pesadez y el dolor en tus piernas?',
    options: [
      { value: 'yes', label: 'Sí, quiero sentir mis piernas livianas' },
      { value: 'thinking', label: 'Aún lo estoy pensando' },
    ],
  },
  16: {
    type: 'question',
    question: 'Si existiera un método natural y seguro que elimine la hinchazón sin medicamentos ni drenajes, ¿lo probarías?',
    options: [
      { value: 'yes', label: 'Sí, quiero probarlo' },
      { value: 'later', label: 'Tal vez más adelante' },
    ],
  },
  17: {
    type: 'social_proof',
    testimonials: [
      '“En una semana ya veía mis piernas más livianas.” – Paula, 41 años',
      '“Desapareció la hinchazón en dos semanas.” – María José, 39 años',
      '“Volví a usar shorts sin miedo.” – Carla, 45 años',
      '“Los resultados hablan por sí solos, estoy feliz.” – Sofia, 35 años',
    ],
    buttonText: '¡Sí, quiero ver los mismos resultados!',
  },
  18: {
    type: 'final',
    imageUrl: 'https://energiavital.shop/images/mock.jpg',
    imageAlt: 'Mockup del programa Piernas Ligeras',
    cards: [
      {
        icon: FileText,
        title: 'Tu Protocolo Personalizado',
        items: [
          { icon: Check, text: 'Plan antiinflamatorio natural' },
          { icon: Leaf, text: 'Tés y suplementos drenantes' },
          { icon: Bike, text: 'Ejercicios suaves para activar la circulación' },
          { icon: BedDouble, text: 'Rutina nocturna de descanso' },
        ],
      },
      {
        icon: Gift,
        title: 'Bonos exclusivos (solo esta semana)',
        items: [
          { icon: BookOpenText, text: 'Ebook: 7 Hierbas Antiinflamatorias Naturales' },
          { icon: BookOpenText, text: 'Guía: Batidos para Mejorar la Circulación' },
          { icon: Users, text: 'Acceso al grupo privado de apoyo' },
        ],
      },
      {
        icon: ShieldCheck,
        title: 'Garantía y Urgencia',
        items: [
          { text: 'Garantía de satisfacción de 7 días' },
          { icon: BadgeAlert, text: '<b>Solo por esta semana: USD 9.90</b> (antes 40 USD)' },
          { text: 'Aprovecha antes de que finalice la oferta' },
        ],
      },
    ],
    buttonText: 'Acceder a mi protocolo personalizado',
    paymentUrl: 'https://pay.hotmart.com/F102380616C',
    subText: 'Recibirás todo el programa directamente en tu WhatsApp después del pago.',
  },
};
