import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Lightbulb,
  MapPin,
  Navigation,
  QrCode,
  ShieldAlert,
  Sparkles,
  Star,
  Trophy,
  X,
} from "lucide-react";
import MapView from "../components/MapView";
import { Badge, Button, LinkButton, PageTransition, Progress } from "../components/UI";
import { missions } from "../data/mock";
import { useApp } from "../state/AppContext";

export default function MissionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completed, completeMission, toast, name } = useApp();
  const mission = missions.find((m) => m.id === id);
  const [selected, setSelected] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [success, setSuccess] = useState(false);
  const [earnedNow, setEarnedNow] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setSelected(null);
    setAnswer(null);
    setShowHint(false);
    setWrong(false);
    setSuccess(false);
    setEarnedNow(false);
    setAttempts(0);
  }, [id]);

  const nextMission = useMemo(() => {
    if (!mission) return missions[0];
    const idx = missions.findIndex((m) => m.id === mission.id);
    return missions[(idx + 1) % missions.length];
  }, [mission]);

  if (!mission) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon"><MapPin size={22} /></span>
        <h3>Görev bulunamadı.</h3>
        <p>Bu görev kaldırılmış olabilir. Görev listesine dön.</p>
        <LinkButton to="/app/gorevler" variant="primary" size="md">Görevlere dön</LinkButton>
      </div>
    );
  }

  const isDone = completed.includes(mission.id);

  const submit = () => {
    if (!selected) {
      toast("Önce bir cevap seç.", "info");
      return;
    }
    setAttempts((a) => a + 1);
    if (selected === mission.answer) {
      setWrong(false);
      setSuccess(true);
      if (!isDone) {
        setEarnedNow(true);
        completeMission(mission);
      } else {
        setEarnedNow(false);
        toast("Bu görev zaten tamamlanmıştı.", "info");
      }
    } else {
      setWrong(true);
      toast("Bu değil. İpucunu tekrar oku veya haritaya bak.", "error");
    }
  };

  return (
    <PageTransition>
      <div className="mission-detail">
        <div className="mission-detail__top">
          <button type="button" className="back-link" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} /> Geri
          </button>
          <div className="mission-detail__top-right">
            {isDone && <Badge tone="green"><Check size={12} /> Tamamlandı</Badge>}
            <Badge tone="gold"><Star size={12} /> {mission.points} puan</Badge>
          </div>
        </div>

        <div className="mission-hero" style={{ backgroundImage: `url(${mission.image})` }}>
          <div className="mission-hero__overlay" />
          <div className="mission-hero__content">
            <div className="mission-hero__badges">
              <Badge tone="dark">{mission.district.toUpperCase()}</Badge>
              <Badge tone="gold">GÖREV {String(mission.order).padStart(2, "0")}</Badge>
            </div>
            <h1>{mission.title}</h1>
            <div className="mission-hero__meta">
              <span><Clock size={15} /> {mission.duration}</span>
              <span><MapPin size={15} /> {mission.district}</span>
              <span><Star size={15} /> {mission.difficulty}</span>
            </div>
          </div>
        </div>

        <div className="mission-detail__grid">
          <div className="mission-detail__main">
            <section className="mission-block">
              <span className="eyebrow">HİKÂYE</span>
              <h2>Burada ne arıyoruz?</h2>
              <p className="mission-story">{mission.story}</p>
            </section>

            <section className="clue-card">
              <span className="clue-card__icon"><Lightbulb size={20} /></span>
              <div>
                <span className="eyebrow">İPUCU</span>
                <h3>{mission.clue}</h3>
                <AnimatePresence>
                  {showHint && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="clue-card__hint"
                    >
                      <strong>İpucu:</strong> {mission.hint}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button type="button" className="text-link" onClick={() => setShowHint((v) => !v)}>
                  {showHint ? "İpucunu gizle" : "İpucu al"}
                </button>
              </div>
            </section>

            <section className={`answer-card ${wrong ? "is-wrong" : ""}`}>
              <div className="answer-card__head">
                <div>
                  <span className="eyebrow">CEVAP</span>
                  <h2>Doğru cevabı seç.</h2>
                </div>
                <span className="answer-card__attempt">{attempts > 0 ? `${attempts} deneme` : "İlk deneme"}</span>
              </div>
              <div className="answer-options">
                {mission.options.map((opt, i) => {
                  const chosen = selected === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={success}
                      className={`answer-option ${chosen ? "is-selected" : ""} ${success && opt === mission.answer ? "is-correct" : ""}`}
                      onClick={() => {
                        setSelected(opt);
                        setWrong(false);
                      }}
                    >
                      <span className="answer-option__letter">{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                      {chosen && <Check size={17} />}
                    </button>
                  );
                })}
              </div>
              {wrong && (
                <p className="answer-card__error">
                  <X size={15} /> Bu cevap doğru değil. İpucunu tekrar oku.
                </p>
              )}
              <div className="answer-card__actions">
                <Button variant="primary" size="lg" onClick={submit} disabled={success || !selected}>
                  {success ? "Tamamlandı" : "Cevabı gönder"} <ArrowRight size={17} />
                </Button>
                <Link to={`/app/tara?mission=${mission.id}`} className="btn btn--secondary btn--lg">
                  <QrCode size={17} /> Sahada doğrula
                </Link>
              </div>
            </section>

            <section className="safety-card">
              <span className="safety-card__icon"><ShieldAlert size={20} /></span>
              <div>
                <strong>Güvenli keşif</strong>
                <p>{mission.safety}</p>
              </div>
            </section>
          </div>

          <aside className="mission-detail__side">
            <div className="side-map-card">
              <MapView missions={[mission]} height={220} interactive={false} selectedId={mission.id} />
              <div className="side-map-card__body">
                <span className="eyebrow">KONUM</span>
                <strong>{mission.district}, Kayseri</strong>
                <p>{mission.clue}</p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${mission.lat},${mission.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--md"
                >
                  <Navigation size={15} /> Yol tarifi
                </a>
              </div>
            </div>

            <div className="side-progress-card">
              <div className="side-progress-card__head">
                <span className="eyebrow">GÖREV DURUMU</span>
                <strong>{isDone ? "Tamamlandı" : "Açık"}</strong>
              </div>
              <Progress value={isDone ? 100 : success ? 100 : 35} />
              <ul>
                <li className={isDone || success ? "is-done" : ""}><Check size={14} /> Hikâyeyi oku</li>
                <li className={showHint ? "is-done" : ""}><Check size={14} /> İpucunu gör</li>
                <li className={isDone || success ? "is-done" : ""}><Check size={14} /> Cevabı doğrula</li>
              </ul>
            </div>

            <div className="side-next-card">
              <span className="eyebrow">SIRADAKİ</span>
              <h3>{nextMission.title}</h3>
              <p>{nextMission.district} · {nextMission.points} puan</p>
              <Link to={`/app/gorev/${nextMission.id}`} className="text-link">
                Göreve git <ChevronRight size={15} />
              </Link>
            </div>
          </aside>
        </div>

        <AnimatePresence>
          {success && (
            <motion.div
              className="success-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="success-card"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 10 }}
                transition={{ type: "spring", damping: 22, stiffness: 260 }}
              >
                <span className="success-card__star"><Star size={34} /></span>
                <span className="eyebrow">GÖREV TAMAMLANDI</span>
                <h2>Harika iş, {name}!</h2>
                <p>{mission.title} tamamlandı. {earnedNow ? `+${mission.points} puan hesabına eklendi.` : "Bu görevi daha önce bitirmiştin."}</p>
                <div className="success-card__stats">
                  <div><strong>+{mission.points}</strong><span>puan</span></div>
                  <div><strong>{mission.district}</strong><span>bölge</span></div>
                  <div><strong>1</strong><span>rozet yolu</span></div>
                </div>
                <div className="success-card__actions">
                  <Button variant="primary" size="lg" onClick={() => setSuccess(false)}>
                    Görevde kal
                  </Button>
                  <Link to={`/app/gorev/${nextMission.id}`} className="btn btn--secondary btn--lg">
                    Sıradaki görev <ArrowRight size={16} />
                  </Link>
                </div>
                <Link to="/app/gorevler" className="text-link text-link--center">
                  Tüm görevlere dön
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
