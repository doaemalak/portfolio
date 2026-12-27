const Projects = () => {
  const projects = [
    {
      title: "Stage d'été — Mizan, assistant juridique marocain",
      tech: ['LangGraph', 'Qdrant', 'BGE-M3', 'Ollama', 'FastAPI', 'n8n'],
      desc: "RAG local et bilingue (français / arabe) sur le Code Pénal, le Code de Procédure Pénale et le Code de la Route : recherche hybride, reranker, refus hors périmètre et citations vérifiées. Démo en ligne disponible.",
      link: 'https://doaemalak.github.io/demo/mizan/',
    },
    {
      title: "StudyAbroad AI — Chatbot d'études à l'étranger",
      tech: ['LangGraph', 'FastAPI', 'Next.js', 'Qdrant', 'Ollama', 'n8n'],
      desc: "Chatbot RAG qui accompagne l'étudiant de l'orientation au visa : 61 sources officielles, recherche hybride, réponses sourcées et datées, feuille de route et simulateur de budget. Veille quotidienne des sources avec n8n. Vidéo de démonstration sur le portfolio.",
      link: 'https://doaemalak.github.io/demo/studyabroad/',
    },
    {
      title: 'ContentFlow AI — Automatisation de contenus',
      tech: ['n8n', 'FastAPI', 'Ollama', 'ChromaDB', 'RAG'],
      desc: "Une idée brute devient trois publications prêtes à valider (LinkedIn, X, Instagram) dans la voix de la marque : RAG sur la charte éditoriale, un agent par réseau, garde-fous vérifiés par code et validation humaine. Démo Python et workflow n8n.",
      link: 'https://doaemalak.github.io/demo/contentflow/',
    },
    {
      title: 'Génération de QCM avec validation automatique',
      tech: ['Python', 'Qwen3-4B', 'Transformers', 'NLI'],
      desc: "Un LLM ouvert génère des QCM à partir de supports de cours ; un validateur QA + NLI rejette ceux qui ne sont pas répondables ou ambigus. Évaluation humaine en aveugle et export Moodle. Démo en ligne disponible.",
      link: 'https://doaemalak.github.io/demo/qcm/',
    },
    {
      title: "Prévision de l'attrition télécom (MLOps)",
      tech: ['MLflow', 'DVC', 'FLAML', 'FastAPI', 'Docker', 'Django', 'Expo'],
      desc: "Chaîne MLOps complète pour cibler, dans un budget, les clients les plus rentables à retenir : pipeline DVC, registre MLflow (champion / challenger), API dans Docker servie à un site web et une app mobile, surveillance de la dérive. Gain net de 4 958 $ contre 1 633 $ pour un ciblage naïf.",
      link: 'https://doaemalak.github.io/demo/mlops/',
    },
    {
      title: 'Barrages du Tensift — Pipeline Big Data avec Spark',
      tech: ['PySpark', 'Structured Streaming', 'Spark SQL', 'MLlib', 'FastAPI', 'ECharts'],
      desc: "Suivi des réserves d'eau de cinq barrages de la région de Marrakech (données ouvertes data.gov.ma) : ingestion en flux, couches bronze / silver / gold, analyses Spark SQL et prévision du remplissage à 7 jours avec MLlib, dans une application web interactive. Projet réalisé en binôme. Démo en ligne disponible.",
      link: 'https://doaemalak.github.io/demo/barrages/',
    },
    {
      title: 'PlaceLibre — Détection de places de parking',
      tech: ['PyTorch', 'OpenCV', 'ONNX Runtime', 'scikit-learn', 'FastAPI', 'JavaScript'],
      desc: "À partir d'une photo de caméra, l'application compte les places libres et signale celles où le modèle hésite. CNN entraîné sur PKLot : 99,5 % des places bien reconnues sur 18 journées jamais vues, soit 3,5 fois moins d'erreurs qu'un SVM. API sécurisée et interface web. Démo en ligne disponible.",
      link: 'https://doaemalak.github.io/demo/placelibre/',
    },
    {
      title: 'Analyse Sémantique — Yelp Polarity',
      tech: ['Python', 'NLP', 'Data Mining', 'Scikit-learn'],
      desc: "Pipeline complet d'analyse de sentiments sur le dataset Yelp Polarity : prétraitement textuel, extraction de features TF-IDF, et classification avec plusieurs algorithmes ML.",
      link: 'https://doaemalak.github.io/demo/yelp/',
    },
    {
      title: 'PFA 1 — Gestion de Stock',
      tech: ['Laravel', 'React', 'MySQL', 'REST API'],
      desc: 'Application web full-stack pour la gestion des stocks, fournisseurs et commandes. Interface React moderne avec backend Laravel et base de données MySQL.',
      link: 'https://doaemalak.github.io/demo/stockify/',
    },
    {
      title: 'PFA 2 — Segmentation de Tumeurs Cérébrales',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning'],
      desc: "Application de segmentation automatique de tumeurs cérébrales par IRM. Modèle U-Net entraîné pour détecter et délimiter les zones tumorales avec précision.",
      link: 'https://doaemalak.github.io/demo/segmentation/',
    },
    {
      title: 'Brain Tumor Detector',
      tech: ['Python', 'CNN', 'Keras', 'Computer Vision'],
      desc: "Détecteur de tumeurs cérébrales basé sur un CNN. Classification binaire d'images IRM pour identifier la présence de tumeurs.",
      link: 'https://doaemalak.github.io/demo/brain-tumor/',
    },
    {
      title: 'Mentor Clean Code (SMA)',
      tech: ['Python', 'Multi-Agents', 'SPADE', 'IA'],
      desc: "Système Multi-Agents pour l'analyse et la correction automatique de code. Les agents collaborent pour détecter les violations de bonnes pratiques.",
      link: 'https://doaemalak.github.io/demo/mentor/',
    },
    {
      title: "IA : Générateur d'Hypothèses (RAG)",
      tech: ['Python', 'Ollama', 'ChromaDB', 'LangChain'],
      desc: "Outil d'IA générative hors ligne pour la recherche scientifique. Pipeline Multi-Agents avec RAG pour générer et valider des hypothèses à partir de documents.",
      link: 'https://doaemalak.github.io/demo/rag-hypotheses/',
    },
  ];

  return (
    <div className="min-h-screen bg-bg dark:bg-dark-bg pt-24 pb-20 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-8">
        <div className="text-center mb-16 animate-fade-in">
          <p className="section-eyebrow">Projets</p>
          <h2 className="section-title">Réalisations</h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card p-7 flex flex-col animate-slide-up group"
              style={{ animationDelay: `${index * 0.07}s` }}
            >
              <h3 className="text-sm font-semibold text-primary dark:text-white mb-3 group-hover:text-accent dark:group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
              </div>
              <p className="text-muted dark:text-slate-400 text-sm leading-relaxed flex-grow mb-5">{project.desc}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent text-sm font-medium hover:text-accentHover transition-colors"
              >
                Voir la démo
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
