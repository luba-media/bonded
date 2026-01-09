import { useState, createContext, useContext, ReactNode } from "react";

type Language = "en" | "he" | "es" | "de" | "fr";

interface Translations {
  quiz: {
    exitQuiz: string;
    of: string;
    stronglyDisagree: string;
    disagree: string;
    neutral: string;
    agree: string;
    stronglyAgree: string;
    back: string;
    next: string;
    seeResults: string;
    yourStyleRevealed: string;
    hereIsAGlimpse: string;
    unlockFullReport: string;
    deepAnalysis: string;
    personalizedScripts: string;
    strengthsBlindSpots: string;
    actionableHabits: string;
    getFullReport: string;
    processing: string;
    saveMyResults: string;
    returnHome: string;
    yourPremiumReport: string;
    deepInsight: string;
    deepInsightText: string;
    relationshipStrength: string;
    relationshipStrengthText: string;
    growthArea: string;
    growthAreaText: string;
    communicationScript: string;
    communicationScriptText: string;
  };
  dimensions: Record<string, string>;
  questions: Record<number, string>;
}

const translations: Record<Language, Translations> = {
  en: {
    quiz: {
      exitQuiz: "Exit quiz",
      of: "of",
      stronglyDisagree: "Strongly Disagree",
      disagree: "Disagree",
      neutral: "Neutral",
      agree: "Agree",
      stronglyAgree: "Strongly Agree",
      back: "Back",
      next: "Next",
      seeResults: "See Results",
      yourStyleRevealed: "Your Style Revealed!",
      hereIsAGlimpse: "Here's a glimpse into your relationship style",
      unlockFullReport: "Unlock Your Full Report",
      deepAnalysis: "Deep analysis of all 5 dimensions",
      personalizedScripts: "Personalized communication scripts",
      strengthsBlindSpots: "Relationship strengths & blind spots",
      actionableHabits: "Actionable tiny habits to try today",
      getFullReport: "Get Full Report - $9",
      processing: "Processing...",
      saveMyResults: "Save My Results",
      returnHome: "Return Home",
      yourPremiumReport: "Your Premium Report",
      deepInsight: "Deep Insight:",
      deepInsightText: "Your blend of traits suggests you value both connection and personal space. You process information thoughtfully before sharing.",
      relationshipStrength: "Relationship Strength:",
      relationshipStrengthText: "Your balanced approach to decision-making helps you navigate conflicts with empathy while staying grounded.",
      growthArea: "Growth Area:",
      growthAreaText: "Consider being more direct when expressing needs—your preference for hints may leave others guessing.",
      communicationScript: "Communication Script:",
      communicationScriptText: "\"I need some time to process before we continue this conversation. Can we take a 30-minute break?\"",
    },
    dimensions: {
      energy: "energy",
      information: "information",
      decision: "decision",
      structure: "structure",
      directness: "directness",
    },
    questions: {
      1: "I feel energized after spending time with others",
      2: "I prefer to think things through before speaking",
      3: "I tend to prioritize logic over emotions when making decisions",
      4: "I like having a clear plan rather than keeping options open",
      5: "I find it easy to express my feelings to others",
      6: "I need time alone to recharge after social events",
      7: "I trust my gut instincts over detailed analysis",
      8: "Harmony in relationships matters more to me than being right",
      9: "I adapt easily when plans change at the last minute",
      10: "I prefer hinting at problems rather than addressing them directly",
    },
  },
  he: {
    quiz: {
      exitQuiz: "יציאה מהשאלון",
      of: "מתוך",
      stronglyDisagree: "לא מסכים/ה בכלל",
      disagree: "לא מסכים/ה",
      neutral: "ניטרלי",
      agree: "מסכים/ה",
      stronglyAgree: "מסכים/ה מאוד",
      back: "הקודם",
      next: "הבא",
      seeResults: "לתוצאות",
      yourStyleRevealed: "!סגנון היחסים שלך נחשף",
      hereIsAGlimpse: "הצצה לסגנון מערכות היחסים שלך",
      unlockFullReport: "גלה/י את הדו״ח המלא",
      deepAnalysis: "ניתוח מעמיק של 5 ממדים",
      personalizedScripts: "תסריטי תקשורת מותאמים אישית",
      strengthsBlindSpots: "חוזקות ונקודות עיוורות במערכות יחסים",
      actionableHabits: "הרגלים קטנים לנסות היום",
      getFullReport: "לדו״ח המלא - $9",
      processing: "מעבד...",
      saveMyResults: "שמירת התוצאות",
      returnHome: "חזרה לדף הבית",
      yourPremiumReport: "הדו״ח הפרימיום שלך",
      deepInsight: "תובנה מעמיקה:",
      deepInsightText: "השילוב של התכונות שלך מצביע על כך שאתה/את מעריך/ה גם חיבור וגם מרחב אישי. את/ה מעבד/ת מידע בצורה מחושבת לפני שמשתפ/ת.",
      relationshipStrength: "חוזק במערכות יחסים:",
      relationshipStrengthText: "הגישה המאוזנת שלך לקבלת החלטות עוזרת לך לנווט קונפליקטים עם אמפתיה תוך שמירה על יציבות.",
      growthArea: "אזור לצמיחה:",
      growthAreaText: "שקול/י להיות יותר ישיר/ה כשאת/ה מביע/ה צרכים - ההעדפה שלך לרמזים עלולה להשאיר אחרים בספק.",
      communicationScript: "תסריט תקשורת:",
      communicationScriptText: "\"אני צריך/ה קצת זמן לעבד לפני שנמשיך בשיחה. אפשר לקחת הפסקה של 30 דקות?\"",
    },
    dimensions: {
      energy: "אנרגיה",
      information: "מידע",
      decision: "קבלת החלטות",
      structure: "מבנה",
      directness: "ישירות",
    },
    questions: {
      1: "אני מרגיש/ה מלא/ת אנרגיה אחרי זמן עם אחרים",
      2: "אני מעדיף/ה לחשוב לעומק לפני שאני מדבר/ת",
      3: "אני נוטה לתעדף הגיון על פני רגשות כשאני מקבל/ת החלטות",
      4: "אני אוהב/ת שיש לי תוכנית ברורה במקום להשאיר אפשרויות פתוחות",
      5: "קל לי לבטא את הרגשות שלי לאחרים",
      6: "אני צריך/ה זמן לבד כדי לטעון מחדש אחרי אירועים חברתיים",
      7: "אני סומך/ת על האינסטינקטים שלי יותר מאשר על ניתוח מפורט",
      8: "הרמוניה במערכות יחסים חשובה לי יותר מלהיות צודק/ת",
      9: "אני מסתגל/ת בקלות כשתוכניות משתנות ברגע האחרון",
      10: "אני מעדיף/ה לרמוז על בעיות במקום להתמודד איתן ישירות",
    },
  },
  es: {
    quiz: {
      exitQuiz: "Salir del cuestionario",
      of: "de",
      stronglyDisagree: "Totalmente en desacuerdo",
      disagree: "En desacuerdo",
      neutral: "Neutral",
      agree: "De acuerdo",
      stronglyAgree: "Totalmente de acuerdo",
      back: "Anterior",
      next: "Siguiente",
      seeResults: "Ver resultados",
      yourStyleRevealed: "¡Tu estilo revelado!",
      hereIsAGlimpse: "Un vistazo a tu estilo de relación",
      unlockFullReport: "Desbloquea tu informe completo",
      deepAnalysis: "Análisis profundo de las 5 dimensiones",
      personalizedScripts: "Guiones de comunicación personalizados",
      strengthsBlindSpots: "Fortalezas y puntos ciegos en relaciones",
      actionableHabits: "Pequeños hábitos para probar hoy",
      getFullReport: "Obtener informe completo - $9",
      processing: "Procesando...",
      saveMyResults: "Guardar mis resultados",
      returnHome: "Volver al inicio",
      yourPremiumReport: "Tu informe premium",
      deepInsight: "Perspectiva profunda:",
      deepInsightText: "Tu combinación de rasgos sugiere que valoras tanto la conexión como el espacio personal. Procesas la información cuidadosamente antes de compartir.",
      relationshipStrength: "Fortaleza en relaciones:",
      relationshipStrengthText: "Tu enfoque equilibrado para tomar decisiones te ayuda a navegar conflictos con empatía mientras te mantienes centrado/a.",
      growthArea: "Área de crecimiento:",
      growthAreaText: "Considera ser más directo/a al expresar necesidades—tu preferencia por las indirectas puede dejar a otros adivinando.",
      communicationScript: "Guión de comunicación:",
      communicationScriptText: "\"Necesito algo de tiempo para procesar antes de continuar esta conversación. ¿Podemos tomar un descanso de 30 minutos?\"",
    },
    dimensions: {
      energy: "energía",
      information: "información",
      decision: "decisión",
      structure: "estructura",
      directness: "franqueza",
    },
    questions: {
      1: "Me siento con energía después de pasar tiempo con otros",
      2: "Prefiero pensar las cosas antes de hablar",
      3: "Tiendo a priorizar la lógica sobre las emociones al tomar decisiones",
      4: "Me gusta tener un plan claro en lugar de mantener opciones abiertas",
      5: "Me resulta fácil expresar mis sentimientos a otros",
      6: "Necesito tiempo a solas para recargarme después de eventos sociales",
      7: "Confío más en mis instintos que en el análisis detallado",
      8: "La armonía en las relaciones me importa más que tener razón",
      9: "Me adapto fácilmente cuando los planes cambian en el último momento",
      10: "Prefiero insinuar problemas en lugar de abordarlos directamente",
    },
  },
  de: {
    quiz: {
      exitQuiz: "Quiz beenden",
      of: "von",
      stronglyDisagree: "Stimme überhaupt nicht zu",
      disagree: "Stimme nicht zu",
      neutral: "Neutral",
      agree: "Stimme zu",
      stronglyAgree: "Stimme voll zu",
      back: "Zurück",
      next: "Weiter",
      seeResults: "Ergebnisse anzeigen",
      yourStyleRevealed: "Dein Stil enthüllt!",
      hereIsAGlimpse: "Ein Einblick in deinen Beziehungsstil",
      unlockFullReport: "Vollständigen Bericht freischalten",
      deepAnalysis: "Tiefenanalyse aller 5 Dimensionen",
      personalizedScripts: "Personalisierte Kommunikationsskripte",
      strengthsBlindSpots: "Beziehungsstärken & blinde Flecken",
      actionableHabits: "Kleine Gewohnheiten zum Ausprobieren",
      getFullReport: "Vollständiger Bericht - 9$",
      processing: "Verarbeitung...",
      saveMyResults: "Meine Ergebnisse speichern",
      returnHome: "Zur Startseite",
      yourPremiumReport: "Dein Premium-Bericht",
      deepInsight: "Tiefe Einsicht:",
      deepInsightText: "Deine Eigenschaftskombination deutet darauf hin, dass du sowohl Verbindung als auch persönlichen Raum schätzt. Du verarbeitest Informationen gründlich, bevor du sie teilst.",
      relationshipStrength: "Beziehungsstärke:",
      relationshipStrengthText: "Dein ausgewogener Ansatz bei der Entscheidungsfindung hilft dir, Konflikte mit Empathie zu navigieren und dabei geerdet zu bleiben.",
      growthArea: "Wachstumsbereich:",
      growthAreaText: "Erwäge, direkter zu sein, wenn du Bedürfnisse ausdrückst—deine Vorliebe für Andeutungen kann andere im Unklaren lassen.",
      communicationScript: "Kommunikationsskript:",
      communicationScriptText: "\"Ich brauche etwas Zeit zum Verarbeiten, bevor wir dieses Gespräch fortsetzen. Können wir eine 30-minütige Pause machen?\"",
    },
    dimensions: {
      energy: "Energie",
      information: "Information",
      decision: "Entscheidung",
      structure: "Struktur",
      directness: "Direktheit",
    },
    questions: {
      1: "Ich fühle mich nach Zeit mit anderen energiegeladen",
      2: "Ich denke lieber gründlich nach, bevor ich spreche",
      3: "Ich neige dazu, Logik über Emotionen bei Entscheidungen zu stellen",
      4: "Ich habe lieber einen klaren Plan, als Optionen offen zu halten",
      5: "Es fällt mir leicht, meine Gefühle anderen gegenüber auszudrücken",
      6: "Ich brauche Zeit allein, um mich nach sozialen Ereignissen zu erholen",
      7: "Ich vertraue meinem Bauchgefühl mehr als detaillierter Analyse",
      8: "Harmonie in Beziehungen ist mir wichtiger als Recht zu haben",
      9: "Ich passe mich leicht an, wenn Pläne sich kurzfristig ändern",
      10: "Ich deute Probleme lieber an, anstatt sie direkt anzusprechen",
    },
  },
  fr: {
    quiz: {
      exitQuiz: "Quitter le quiz",
      of: "sur",
      stronglyDisagree: "Pas du tout d'accord",
      disagree: "Pas d'accord",
      neutral: "Neutre",
      agree: "D'accord",
      stronglyAgree: "Tout à fait d'accord",
      back: "Précédent",
      next: "Suivant",
      seeResults: "Voir les résultats",
      yourStyleRevealed: "Votre style révélé !",
      hereIsAGlimpse: "Un aperçu de votre style relationnel",
      unlockFullReport: "Débloquez votre rapport complet",
      deepAnalysis: "Analyse approfondie des 5 dimensions",
      personalizedScripts: "Scripts de communication personnalisés",
      strengthsBlindSpots: "Forces et angles morts relationnels",
      actionableHabits: "Petites habitudes à essayer aujourd'hui",
      getFullReport: "Obtenir le rapport complet - 9$",
      processing: "Traitement...",
      saveMyResults: "Sauvegarder mes résultats",
      returnHome: "Retour à l'accueil",
      yourPremiumReport: "Votre rapport premium",
      deepInsight: "Aperçu approfondi :",
      deepInsightText: "Votre combinaison de traits suggère que vous valorisez à la fois la connexion et l'espace personnel. Vous traitez l'information avec soin avant de la partager.",
      relationshipStrength: "Force relationnelle :",
      relationshipStrengthText: "Votre approche équilibrée de la prise de décision vous aide à naviguer les conflits avec empathie tout en restant ancré(e).",
      growthArea: "Zone de croissance :",
      growthAreaText: "Envisagez d'être plus direct(e) lorsque vous exprimez vos besoins—votre préférence pour les sous-entendus peut laisser les autres dans l'incertitude.",
      communicationScript: "Script de communication :",
      communicationScriptText: "\"J'ai besoin d'un peu de temps pour réfléchir avant de continuer cette conversation. Pouvons-nous prendre une pause de 30 minutes ?\"",
    },
    dimensions: {
      energy: "énergie",
      information: "information",
      decision: "décision",
      structure: "structure",
      directness: "franchise",
    },
    questions: {
      1: "Je me sens énergisé(e) après avoir passé du temps avec d'autres",
      2: "Je préfère réfléchir avant de parler",
      3: "J'ai tendance à privilégier la logique sur les émotions dans mes décisions",
      4: "J'aime avoir un plan clair plutôt que de garder les options ouvertes",
      5: "Je trouve facile d'exprimer mes sentiments aux autres",
      6: "J'ai besoin de temps seul(e) pour me ressourcer après des événements sociaux",
      7: "Je fais plus confiance à mon instinct qu'à l'analyse détaillée",
      8: "L'harmonie dans les relations compte plus pour moi que d'avoir raison",
      9: "Je m'adapte facilement quand les plans changent au dernier moment",
      10: "Je préfère faire allusion aux problèmes plutôt que de les aborder directement",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    isRTL: language === "he",
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
