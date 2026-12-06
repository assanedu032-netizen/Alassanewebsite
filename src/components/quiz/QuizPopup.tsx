import { useEffect, useState } from 'react';
import { ATHLETIK_HUB_URL } from '../../config/site';

/*
  Popup Lead Magnet — Quiz Athletik Hub (CLAUDE.md §8)
  Îlot React monté dans le BaseLayout. Apparaît après ~5 s.
  Le quiz pose 3 questions rapides pour qualifier le visiteur (le nom du programme n'est pas affiché),
  propose une étape e-mail facultative, puis l'envoie vers l'application pour son programme complet.
*/

const STORAGE_KEY = 'athletik-quiz-seen';
const APPEAR_DELAY_MS = 5000;

type ProgramId =
  | 'vertical-dunk'
  | 'triphasique'
  | 'shred-explose'
  | 'microtraining'
  | 'explose-plus';

// Noms des programmes : enregistrés avec le contact (jamais affichés au visiteur).
const PROGRAM_NAMES: Record<ProgramId, string> = {
  'vertical-dunk': 'Vertical Dunk',
  triphasique: 'Triphasique',
  'shred-explose': 'SHRED Explose',
  microtraining: 'Microtraining',
  'explose-plus': 'EXPLOSE+',
};

interface Option {
  label: string;
  value: string;
}

interface Question {
  id: 'niveau' | 'objectif' | 'temps';
  question: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    id: 'niveau',
    question: 'Où en es-tu aujourd’hui ?',
    options: [
      { label: 'Je débute', value: 'debutant' },
      { label: 'J’ai déjà un peu d’expérience', value: 'intermediaire' },
      { label: 'Je suis confirmé', value: 'confirme' },
    ],
  },
  {
    id: 'objectif',
    question: 'Ton objectif principal ?',
    options: [
      { label: 'Je veux gagner en détente et en hauteur de saut', value: 'detente' },
      { label: 'Je veux gagner en puissance et en explosivité', value: 'puissance' },
      { label: 'Je veux progresser sans me blesser', value: 'prudence' },
      { label: 'Je débute / Je veux construire des bases solides', value: 'bases' },
    ],
  },
  {
    id: 'temps',
    question: 'Combien de temps peux-tu y consacrer ?',
    options: [
      { label: 'Peu de temps, séances courtes', value: 'peu' },
      { label: 'Du temps, je suis disponible', value: 'normal' },
    ],
  },
];

type Answers = Partial<Record<Question['id'], string>>;

// Réponses → programme (correspondances validées par Alassane, CLAUDE.md §6).
// Le niveau et le temps sont enregistrés avec le lead ; le temps départage seulement les débutants.
function recommend(answers: Answers): ProgramId {
  const { objectif, temps } = answers;

  if (objectif === 'detente') return 'vertical-dunk';
  if (objectif === 'puissance') return 'explose-plus';
  if (objectif === 'prudence') return 'triphasique';

  // Débutant / bases solides : Microtraining si peu de temps, sinon SHRED Explose.
  return temps === 'peu' ? 'microtraining' : 'shred-explose';
}

export default function QuizPopup() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  // Profil calculé à la fin des questions (étape e-mail, puis page de fin).
  const [result, setResult] = useState<ProgramId | null>(null);
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Ouverture manuelle via les boutons « Trouver mon programme »
    // (n'importe quel élément qui dispatch l'événement window 'open-athletik-quiz').
    const openNow = () => {
      restart();
      setOpen(true);
    };
    window.addEventListener('open-athletik-quiz', openNow);

    // Ouverture automatique après ~5 s, une seule fois par visiteur.
    let timer: number | undefined;
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      timer = window.setTimeout(() => setOpen(true), APPEAR_DELAY_MS);
    }
    return () => {
      window.removeEventListener('open-athletik-quiz', openNow);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  function dismiss() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* localStorage indisponible : on ignore */
    }
  }

  function selectOption(value: string) {
    const q = QUESTIONS[step];
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // Dernière question : étape e-mail (facultative), puis page de fin vers l'application.
      setResult(recommend(next));
    }
  }

  // E-mail facultatif : envoyé seulement si la case « Recevoir des conseils par e-mail » est cochée.
  // Capture via Netlify Forms (fire-and-forget) ; l'accès à l'application ne dépend jamais de cet envoi.
  function submitEmail() {
    if (!result || !consent) return;
    try {
      const body = new URLSearchParams({
        'form-name': 'quiz-lead',
        email,
        programme: PROGRAM_NAMES[result],
        objectif: answers.objectif ?? '',
        niveau: answers.niveau ?? '',
        temps: answers.temps ?? '',
        consentement: 'conseils par e-mail',
      });
      void fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      }).catch(() => {});
    } catch {
      /* on ne bloque jamais l'affichage du résultat */
    }
    setDone(true);
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setResult(null);
    setEmail('');
    setConsent(false);
    setDone(false);
  }

  // Fermeture clavier (Échap)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  const progress = done ? 100 : result ? 92 : (step / QUESTIONS.length) * 100;
  const emailValid = /.+@.+\..+/.test(email) && consent;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-title"
    >
      {/* Overlay */}
      <button
        type="button"
        aria-label="Fermer"
        onClick={dismiss}
        className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm"
      />

      {/* Carte */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* En-tête navy */}
        <div className="relative bg-navy px-6 pb-7 pt-8 text-center text-white">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Fermer le quiz"
            className="absolute right-1 top-1 p-3 text-cream/70 transition-colors hover:text-gold"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Athletik Hub
          </p>
          <h2
            id="quiz-title"
            className="mx-auto max-w-md text-balance px-4 text-3xl font-black leading-[1.08] sm:text-4xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {done ? 'C’est prêt.' : 'Quel programme est vraiment fait pour toi ?'}
          </h2>
          {/* Barre de progression */}
          <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gold transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Corps */}
        <div className="px-6 py-6">
          {!result && step === 0 && (
            <p className="mb-5 text-sm leading-relaxed text-navy/70">
              Tu passes ton temps à chercher le bon programme… sans être sûr de faire le bon choix ?
              Réponds à 3 questions rapides. Découvre ce qui correspond vraiment à tes objectifs. Et
              retrouve toute ta progression dans Athletik Hub — ton compagnon de progression, toujours
              avec toi.
            </p>
          )}

          {!result && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gold-ink">
                Question {step + 1} / {QUESTIONS.length}
              </p>
              <h3
                className="mb-4 text-lg font-bold text-navy"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {QUESTIONS[step].question}
              </h3>
              <div className="flex flex-col gap-2.5">
                {QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => selectOption(opt.value)}
                    className="group flex items-center justify-between rounded-xl border border-navy/15 px-4 py-3 text-left text-navy transition-all hover:border-gold hover:bg-cream"
                  >
                    <span className="font-medium">{opt.label}</span>
                    <span className="text-navy/70 transition-colors group-hover:text-gold">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="-mb-3 mt-1 py-3 text-sm text-navy/70 transition-colors hover:text-navy"
                >
                  ← Précédent
                </button>
              )}
            </div>
          )}

          {/* Étape e-mail, facultative. */}
          {result && !done && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitEmail();
              }}
              className="text-center"
            >
              <h3 className="text-lg font-bold text-navy" style={{ fontFamily: 'var(--font-heading)' }}>
                Une dernière chose (facultatif)
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-navy/70">
                Laisse ton e-mail si tu veux recevoir des conseils. Tu peux aussi passer cette étape.
              </p>
              <label htmlFor="quiz-email" className="sr-only">
                Ton e-mail
              </label>
              <input
                id="quiz-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ton@email.com"
                autoComplete="email"
                className="mt-4 w-full rounded-full border border-navy/15 px-5 py-3 text-navy placeholder:text-navy/70 focus:border-gold focus:outline-none"
              />
              <p className="mt-2 text-xs text-navy/70">Votre email reste privé et ne sera jamais partagé.</p>
              <label className="mt-3 flex min-h-11 cursor-pointer items-center justify-center gap-3 text-sm text-navy/80">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="h-5 w-5 flex-none accent-[#1b2a4a]"
                />
                <span>Recevoir des conseils par e-mail</span>
              </label>
              <p className="text-xs leading-relaxed text-navy/70">
                J'accepte de recevoir des conseils par email. Je peux me désinscrire à tout moment.
              </p>
              <button
                type="submit"
                disabled={!emailValid}
                className="btn-gold mt-3 w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continuer
              </button>
              <button
                type="button"
                onClick={() => setDone(true)}
                className="-mb-3 mt-1 block w-full py-3 text-sm text-navy/70 transition-colors hover:text-navy"
              >
                Passer cette étape
              </button>
            </form>
          )}

          {/* Page de fin : aucun nom de programme, tout se passe dans l'application. */}
          {done && (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                <svg className="h-7 w-7 text-gold-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-navy" style={{ fontFamily: 'var(--font-heading)' }}>
                Bienvenue sur la bonne voie.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-navy/75">
                Ton analyse est prête pour toi. Ouvre Athletik Hub et commence à progresser dès
                aujourd'hui.
              </p>
              <a
                href={ATHLETIK_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold btn-cta mt-6"
              >
                <span aria-hidden="true">🚀</span> Découvrir mon programme
              </a>
              <p className="mt-3 text-sm text-navy/70">
                Ton programme, tes séances, tes progrès — tout au même endroit.
              </p>
              <button
                type="button"
                onClick={restart}
                className="-mb-3 block w-full py-3 text-sm text-navy/70 transition-colors hover:text-navy"
              >
                Refaire le quiz
              </button>
            </div>
          )}

          {!result && (
            <button
              type="button"
              onClick={dismiss}
              className="-mb-3 mt-2 block w-full py-3 text-center text-sm text-navy/70 transition-colors hover:text-navy"
            >
              Continuer ma lecture
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
