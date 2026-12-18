import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  Check,
  Clock,
  Compass,
  Crosshair,
  Flame,
  Footprints,
  Gem,
  Lightbulb,
  LocateFixed,
  Lock,
  MapPin,
  Navigation,
  Route,
  ShieldCheck,
  Snowflake,
  Target,
  Trophy,
  X,
} from "lucide-react";
import HuntMap from "../components/HuntMap";
import { Badge, Button, LinkButton, PageTransition, StarMark } from "../components/UI";
import { Confetti, StarBuddy, TreasureChest } from "../components/GameArt";
import { getHuntById, hunts } from "../data/hunts";
import { useApp } from "../state/AppContext";
import {
  bearingDegrees,
  compassDirection,
  distanceBand,
  distanceMeters,
  heatLevel,
  moveLatLng,
  type LatLng,
} from "../utils/geo";

type Phase = "brief" | "puzzle" | "hunt" | "field" | "code" | "success";
type StageStatus = "idle" | "correct" | "wrong";

function GridFigure() {
  return (
    <div className="puzzle-grid" aria-hidden="true">
      {Array.from({ length: 25 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

function CodeSlots({
  collected,
  fieldCode,
}: {
  collected: string[];
  fieldCode: string | null;
}) {
  return (
    <div className="hunt-code-slots">
      {Array.from({ length: 4 }, (_, i) => {
        const char = i === 3 ? fieldCode : collected[i];
        const locked = i === 3 && !fieldCode;
        return (
          <span key={i} className={`${char ? "is-filled" : ""} ${locked ? "is-locked" : ""}`}>
            {char ?? (locked ? <Lock size={13} /> : "?")}
          </span>
        );
      })}
    </div>
  );
}

export default function HuntDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completedHunts, savedHunts, toggleSavedHunt, completeHunt, toast } = useApp();
  const hunt = getHuntById(id);
  const alreadyDone = hunt ? completedHunts.includes(hunt.id) : false;
  const [phase, setPhase] = useState<Phase>(alreadyDone ? "success" : "brief");
  const [wasDone, setWasDone] = useState(alreadyDone);
  const [stageIndex, setStageIndex] = useState(0);
  const [stageAnswer, setStageAnswer] = useState<string | null>(null);
  const [stageStatus, setStageStatus] = useState<StageStatus>("idle");
  const [stageHint, setStageHint] = useState(false);
  const [collected, setCollected] = useState<string[]>([]);
  const [fieldCode, setFieldCode] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [earned, setEarned] = useState(0);
  const [demo, setDemo] = useState(true);
  const [userPos, setUserPos] = useState<LatLng>(hunt ? [hunt.start.lat, hunt.start.lng] : [38.7225, 35.489]);
  const [showCompass, setShowCompass] = useState(false);
  const [watchId, setWatchId] = useState<number | null>(null);

  useEffect(() => {
    if (!hunt) return;
    const done = completedHunts.includes(hunt.id);
    setWasDone(done);
    setPhase(done ? "success" : "brief");
    setStageIndex(0);
    setStageAnswer(null);
    setStageStatus("idle");
    setStageHint(false);
    setCollected([]);
    setFieldCode(null);
    setCodeInput("");
    setCodeError(false);
    setHintUsed(false);
    setEarned(0);
    setDemo(true);
    setUserPos([hunt.start.lat, hunt.start.lng]);
    setShowCompass(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hunt?.id]);

  useEffect(() => {
    return () => {
      if (watchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(watchId);
    };
  }, [watchId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [phase, stageIndex]);

  if (!hunt) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon"><MapPin size={22} /></span>
        <h3>Hazine bulunamadı.</h3>
        <p>Bu av kaldırılmış olabilir. Hazine listesine dön.</p>
        <LinkButton to="/app/hazine" variant="primary" size="md">Hazineye dön</LinkButton>
      </div>
    );
  }

  const stage = hunt.stages[stageIndex];
  const target: LatLng = [hunt.target.lat, hunt.target.lng];
  const distance = distanceMeters(userPos, target);
  const heat = heatLevel(distance);
  const unlocked = distance <= hunt.unlockRadius;
  const direction = compassDirection(bearingDegrees(userPos, target));
  const saved = savedHunts.includes(hunt.id);
  const difficultyTone = hunt.difficulty === "Efsane" ? "dark" : hunt.difficulty === "Çok zor" ? "gold" : "terracotta";
  const stageProgress = Math.round(((stageIndex + (stageStatus === "correct" ? 1 : 0)) / hunt.stages.length) * 100);
  const modalRoot = document.querySelector(".app-shell") ?? document.body;

  const nextHunt = useMemo(() => {
    const open = hunts.find((h) => h.id !== hunt.id && !completedHunts.includes(h.id));
    return open ?? hunts[(hunts.findIndex((h) => h.id === hunt.id) + 1) % hunts.length];
  }, [hunt.id, completedHunts]);

  const startHunt = () => {
    setPhase("puzzle");
    setStageIndex(0);
    setStageAnswer(null);
    setStageStatus("idle");
    setCollected([]);
    setFieldCode(null);
    setHintUsed(false);
    toast("Zihin kilidi açıldı. Üç aşamayı çöz, sonra sokağa çık.", "info");
  };

  const submitStage = () => {
    if (!stageAnswer) {
      toast("Önce bir cevap seç.", "info");
      return;
    }
    if (stageAnswer.trim().toLocaleLowerCase("tr-TR") === stage.answer.toLocaleLowerCase("tr-TR")) {
      setStageStatus("correct");
      if (!collected.includes(stage.code)) setCollected((prev) => [...prev, stage.code]);
    } else {
      setStageStatus("wrong");
      toast("Bu cevap değil. İpucunu tekrar oku.", "error");
    }
  };

  const nextStage = () => {
    if (stageIndex + 1 >= hunt.stages.length) {
      setPhase("hunt");
      toast("Zihin kilidi açıldı. Şimdi arama alanına git.", "success");
      return;
    }
    setStageIndex((i) => i + 1);
    setStageAnswer(null);
    setStageStatus("idle");
    setStageHint(false);
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      toast("Tarayıcı konumu desteklemiyor. Demo modunu kullan.", "error");
      return;
    }
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    toast("Konum izni isteniyor...", "info");
    const watch = navigator.geolocation.watchPosition(
      (pos) => {
        setDemo(false);
        setUserPos([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {
        setDemo(true);
        toast("Konum alınamadı. Demo modunda haritaya dokunarak yürüyebilirsin.", "info");
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 8000 },
    );
    setWatchId(watch);
  };

  const move = (north: number, east: number) => {
    if (watchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setDemo(true);
    setUserPos((prev) => moveLatLng(prev, north, east));
  };

  const revealFieldCode = () => {
    setFieldCode(hunt.fieldCode);
    toast(`Saha kartı bulundu: son karakter ${hunt.fieldCode}`, "success");
  };

  const openCode = () => {
    if (!fieldCode) {
      toast("Önce hedefteki saha kartını bul.", "info");
      return;
    }
    setPhase("code");
    setCodeInput("");
    setCodeError(false);
  };

  const submitCode = () => {
    const expected = [...collected, hunt.fieldCode].join("").toUpperCase();
    if (codeInput.trim().toUpperCase() !== expected) {
      setCodeError(true);
      toast("Kasa açılmadı. Şifre parçalarını kontrol et.", "error");
      return;
    }
    setCodeError(false);
    if (!wasDone) {
      const result = completeHunt(hunt, hintUsed);
      setEarned(result.points);
    }
    setPhase("success");
  };

  if (phase === "success") {
    return (
      <PageTransition>
        <div className="hunt-success">
          <Confetti />
          <div className="hunt-success__image" style={{ backgroundImage: `url(${hunt.image})` }}>
            <span className="hunt-success__star"><Trophy size={32} /></span>
          </div>
          <div className="hunt-success__body">
            <span className="eyebrow">HAZİNE BULUNDU</span>
            <h1>{hunt.title}</h1>
            <p>{wasDone ? "Bu hazineyi daha önce bulmuştun. Hikâyesini tekrar okuyabilirsin." : `Tebrikler! ${hunt.reward}.`}</p>
            <div className="hunt-success__stats">
              <div><strong>{wasDone ? "0" : `+${earned || hunt.points}`}</strong><span>puan</span></div>
              <div><strong>{hunt.distance}</strong><span>rota</span></div>
              <div><strong>{hunt.badge}</strong><span>rozet</span></div>
            </div>
            <div className="hunt-success__actions">
              <Link to={`/app/hazine/${nextHunt.id}`} className="btn btn--primary btn--lg">
                Sıradaki hazine <ArrowRight size={17} />
              </Link>
              <Link to="/app/hazine" className="btn btn--secondary btn--lg">Tüm hazineler</Link>
            </div>
            <Link to="/app/liderlik" className="text-link text-link--center">Liderliği gör <ArrowRight size={14} /></Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (phase === "brief") {
    return (
      <PageTransition>
        <div className="hunt-brief">
          <div className="hunt-detail__top">
            <button type="button" className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Hazine</button>
            <div className="hunt-detail__top-right">
              <Badge tone="gold"><StarMark size={12} /> {hunt.points} puan</Badge>
              <button type="button" className={`icon-btn ${saved ? "is-saved" : ""}`} onClick={() => toggleSavedHunt(hunt.id)} aria-label="Kaydet">
                <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

          <div className="hunt-brief__hero" style={{ backgroundImage: `url(${hunt.image})` }}>
            <div className="hunt-brief__overlay" />
            <div className="hunt-brief__content">
              <div className="hunt-brief__badges">
                <Badge tone="dark">{hunt.district.toUpperCase()}</Badge>
                <Badge tone="gold"><Gem size={12} /> HAZİNE AVI</Badge>
                <Badge tone={difficultyTone}><Target size={12} /> {hunt.difficulty.toUpperCase()}</Badge>
              </div>
              <h1>{hunt.title}</h1>
              <p>{hunt.intro}</p>
              <div className="hunt-brief__meta">
                <span><Clock size={15} /> {hunt.duration}</span>
                <span><Route size={15} /> {hunt.distance}</span>
                <span><Target size={15} /> {hunt.difficulty}</span>
                <span><ShieldCheck size={15} /> 3 zihin + 1 saha</span>
              </div>
            </div>
          </div>

          <div className="hunt-brief__grid">
            <div className="hunt-brief__main">
              <section className="hunt-block">
                <span className="eyebrow">HİKÂYE</span>
                <h2>Neyin peşindesin?</h2>
                <p>{hunt.story}</p>
              </section>
              <section className="hunt-clue">
                <span className="hunt-clue__icon"><Lightbulb size={21} /></span>
                <div>
                  <span className="eyebrow">İLK İPUCU</span>
                  <h3>{hunt.clue}</h3>
                  <p>Bu av üç zorlu zihin aşaması ve bir saha kilidiyle açılır. Soruları çözmeden harita açılmaz.</p>
                </div>
              </section>
              <div className="hunt-hard">
                <span><Lock size={19} /></span>
                <div>
                  <strong>Bu av masa başında çözülemez.</strong>
                  <p>Üç zihin aşaması şifrenin ilk üç karakterini verir. Son karakter yalnızca hedefteki saha kartında yazılıdır. Sıcak-soğuk oynamadan kasa açılmaz.</p>
                </div>
              </div>
              <div className="hunt-brief__actions">
                <Button variant="primary" size="lg" onClick={startHunt}>
                  Zihin kilidini aç <ArrowRight size={17} />
                </Button>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${hunt.start.lat},${hunt.start.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--lg"
                >
                  <Navigation size={16} /> Başlangıca git
                </a>
              </div>
              <div className="hunt-safety">
                <span><ShieldCheck size={18} /></span>
                <div><strong>Güvenli av</strong><p>{hunt.safety}</p></div>
              </div>
            </div>

            <aside className="hunt-brief__side">
              <div className="hunt-info-card">
                <span className="eyebrow">AV BİLGİSİ</span>
                <div className="hunt-info-row"><span>Başlangıç</span><strong>{hunt.start.label}</strong></div>
                <div className="hunt-info-row"><span>Bölge</span><strong>{hunt.district}</strong></div>
                <div className="hunt-info-row"><span>Hedef</span><strong>Gizli</strong></div>
                <div className="hunt-info-row"><span>Ödül</span><strong>{hunt.reward}</strong></div>
              </div>
              <div className="hunt-info-card hunt-info-card--heat">
                <span className="eyebrow">SICAKLIK</span>
                <div className="hunt-mini-heat">
                  <span><Snowflake size={14} /> Soğuk</span>
                  <span><Flame size={14} /> Sıcak</span>
                </div>
                <div className="hunt-mini-heatbar"><span /></div>
                <p>Hedefe 35–45 m kalınca saha kartı açılır. Son şifre parçası orada.</p>
              </div>
            </aside>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (phase === "puzzle") {
    return (
      <PageTransition>
        <div className="hunt-puzzle">
          <div className="hunt-detail__top">
            <button type="button" className="back-link" onClick={() => setPhase("brief")}><ArrowLeft size={16} /> Av özeti</button>
            <div className="hunt-detail__top-right">
              <Badge tone={difficultyTone}>{hunt.difficulty.toUpperCase()}</Badge>
              <Badge tone="dark"><Target size={12} /> Hedef gizli</Badge>
            </div>
          </div>

          <div className="hunt-puzzle__grid">
            <div className="hunt-puzzle__card">
              <div className="hunt-puzzle__progress">
                <div className="hunt-puzzle__progress-top">
                  <span>ZİHİN KİLİDİ · AŞAMA {stageIndex + 1}/{hunt.stages.length}</span>
                  <strong>%{stageProgress}</strong>
                </div>
                <div className="hunt-puzzle__progress-bar"><span style={{ width: `${stageProgress}%` }} /></div>
              </div>
              <div className="hunt-puzzle__meta">
                <span className="eyebrow">AŞAMA {String(stageIndex + 1).padStart(2, "0")}</span>
                <span className="hunt-puzzle__points"><StarMark size={12} /> {hunt.points} puan</span>
              </div>
              <h1>{stage.title}</h1>
              <p className="hunt-puzzle__prompt">{stage.prompt}</p>
              {stage.figure === "grid5" && <GridFigure />}

              {stage.inputType === "text" ? (
                <label className="hunt-puzzle__input">
                  <span>Cevabını yaz</span>
                  <input
                    value={stageAnswer ?? ""}
                    onChange={(e) => { setStageAnswer(e.target.value); setStageStatus("idle"); }}
                    placeholder="Cevabı buraya yaz"
                    autoFocus
                    onKeyDown={(e) => { if (e.key === "Enter") submitStage(); }}
                  />
                  <small>Sayı veya kelimeyi yaz; büyük/küçük harf fark etmez.</small>
                </label>
              ) : (
              <div className="hunt-puzzle__options">
                {stage.options.map((opt, i) => {
                  const chosen = stageAnswer === opt;
                  const correct = stageStatus === "correct" && opt === stage.answer;
                  const wrong = stageStatus === "wrong" && chosen;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => { if (stageStatus !== "correct") { setStageAnswer(opt); setStageStatus("idle"); } }}
                      className={`hunt-puzzle__option ${chosen ? "is-selected" : ""} ${correct ? "is-correct" : ""} ${wrong ? "is-wrong" : ""}`}
                      disabled={stageStatus === "correct"}
                    >
                      <span>{String.fromCharCode(65 + i)}</span>
                      <strong>{opt}</strong>
                      {correct && <Check size={17} />}
                      {wrong && <X size={17} />}
                    </button>
                  );
                })}
              </div>
              )}

              {stageStatus === "correct" && (
                <motion.div className="hunt-puzzle__solution" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                  <strong>Doğru. Şifre parçası: {stage.code}</strong>
                  <p>{stage.explanation}</p>
                </motion.div>
              )}
              {stageStatus === "wrong" && (
                <div className="hunt-puzzle__wrong"><X size={15} /> Bu cevap değil. İpucunu tekrar oku.</div>
              )}

              <div className="hunt-puzzle__actions">
                {stageStatus === "correct" ? (
                  <Button variant="primary" size="lg" onClick={nextStage}>
                    {stageIndex + 1 >= hunt.stages.length ? "Aramaya başla" : "Sıradaki aşama"} <ArrowRight size={17} />
                  </Button>
                ) : (
                  <>
                    <Button variant="primary" size="lg" onClick={submitStage} disabled={!stageAnswer}>
                      Cevabı kontrol et <ArrowRight size={17} />
                    </Button>
                    <Button variant="secondary" size="lg" onClick={() => { setStageHint(true); setHintUsed(true); }}>
                      <Lightbulb size={17} /> İpucu
                    </Button>
                  </>
                )}
              </div>

              <AnimatePresence>
                {stageHint && stageStatus !== "correct" && (
                  <motion.div className="hunt-hint" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <Lightbulb size={16} />
                    <p>{stage.hint}</p>
                    <small>İpucu kullanırsan toplam puanın %15 azalır.</small>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <aside className="hunt-puzzle__side">
              <div className="hunt-puzzle__buddy">
                <StarBuddy size={62} />
                <div>
                  <strong>Yıldız yanında.</strong>
                  <p>Takılırsan ipucunu aç. Puanın %15 azalır ama yarı yolda bırakmam.</p>
                </div>
              </div>
              <div className="hunt-code-card">
                <span className="eyebrow">ŞİFRE DEFTERİ</span>
                <CodeSlots collected={collected} fieldCode={fieldCode} />
                <p>Üç zihin aşaması + hedefteki saha kartı = kasa şifresi. Kilitli kutu, saha kartını bekliyor.</p>
              </div>
              <div className="hunt-puzzle__why">
                <span><Compass size={18} /></span>
                <p><strong>Sıcak-soğuk neden var?</strong> Zihin kilidi bölgeyi daraltır; saha kartı ise ancak hedefe yürüyünce açılır. Yani cevap masa başında bulunamaz.</p>
              </div>
            </aside>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="hunt-live">
        <div className="hunt-detail__top">
          <button type="button" className="back-link" onClick={() => setPhase("brief")}><ArrowLeft size={16} /> Av özeti</button>
          <div className="hunt-detail__top-right">
            <Badge tone="gold"><StarMark size={12} /> {hunt.points} puan</Badge>
            <Badge tone="dark"><Target size={12} /> Hedef gizli</Badge>
          </div>
        </div>

        <div className="hunt-live__grid">
          <div className="hunt-live__map-wrap">
            <HuntMap hunt={hunt} userPos={userPos} onMove={setUserPos} demo={demo} height={520} />
            <div className="hunt-live__map-note">
              <MapPin size={14} /> {demo ? "Demo modu: haritaya dokun veya adım butonlarını kullan." : "Konumun canlı takip ediliyor."}
            </div>
          </div>

          <aside className={`hunt-panel hunt-panel--${heat.key}`}>
            <div className="hunt-panel__head">
              <div>
                <span className="eyebrow">SICAKLIK</span>
                <h2>{heat.label}</h2>
                <p>{heat.hint}</p>
              </div>
              <span className="hunt-panel__icon" style={{ color: heat.color, background: `${heat.color}18` }}>
                {heat.key === "freezing" || heat.key === "cold" ? <Snowflake size={24} /> : <Flame size={24} />}
              </span>
            </div>

            <div className="hunt-heat">
              <div className="hunt-heat__bar"><span style={{ width: `${heat.pct}%`, background: heat.color }} /></div>
              <div className="hunt-heat__labels"><span>Uzak</span><span>Yakın</span></div>
            </div>

            <div className="hunt-panel__distance">
              <div><span>Yaklaşık mesafe</span><strong>{distanceBand(distance)}</strong></div>
              <div><span>Yön</span><strong>{showCompass ? direction : "—"}</strong></div>
            </div>

            <div className="hunt-code-card hunt-code-card--compact">
              <span className="eyebrow">ŞİFRE DEFTERİ</span>
              <CodeSlots collected={collected} fieldCode={fieldCode} />
            </div>

            <div className="hunt-panel__actions">
              {showCompass ? (
                <div className="hunt-compass">
                  <Compass size={18} />
                  <span><strong>{direction}</strong> yönüne ilerle.</span>
                </div>
              ) : (
                <Button variant="secondary" size="md" onClick={() => setShowCompass(true)}>
                  <Compass size={16} /> Pusulayı aç
                </Button>
              )}
              <Button variant="secondary" size="md" onClick={() => { setStageHint(true); setHintUsed(true); }}>
                <Lightbulb size={16} /> İpucu
              </Button>
            </div>

            <AnimatePresence>
              {stageHint && (
                <motion.div className="hunt-hint" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Lightbulb size={16} />
                  <p>{hunt.hint}</p>
                  <small>İpucu kullanırsan puanın %15 azalır.</small>
                </motion.div>
              )}
            </AnimatePresence>

            {!unlocked && (
              <div className="hunt-locked">
                <span><Lock size={18} /></span>
                <div>
                  <strong>Saha kartı kilitli</strong>
                  <p>Hedefe {hunt.unlockRadius} m kalınca açılır. Şu an: {heat.label}.</p>
                </div>
              </div>
            )}

            {unlocked && (
              <motion.div className="hunt-unlocked" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                <span><Target size={20} /></span>
                <div><strong>Hazine çok yakın!</strong><p>Hedefteki saha kartını bul.</p></div>
                <Button variant="primary" size="md" onClick={() => setPhase("field")}>Saha kartı <ArrowRight size={15} /></Button>
              </motion.div>
            )}

            <div className="hunt-controls">
              <div className="hunt-controls__head">
                <span className="eyebrow">YÜRÜYÜŞ</span>
                <button type="button" className="text-link" onClick={useMyLocation}><LocateFixed size={14} /> Konumumu kullan</button>
              </div>
              <div className="hunt-dpad">
                <button type="button" onClick={() => move(70, 0)} aria-label="Kuzey"><ArrowUp size={18} /></button>
                <button type="button" onClick={() => move(0, -70)} aria-label="Batı"><ArrowLeft size={18} /></button>
                <button type="button" onClick={() => move(-70, 0)} aria-label="Güney"><ArrowDown size={18} /></button>
                <button type="button" onClick={() => move(0, 70)} aria-label="Doğu"><ArrowRight size={18} /></button>
              </div>
              <p><Footprints size={13} /> Her adım ~70 m. Gerçek avda yürüyerek ilerle.</p>
            </div>

            <div className="hunt-panel__foot">
              <span><MapPin size={13} /> {hunt.district}</span>
              <span><Crosshair size={13} /> {hunt.start.label}</span>
            </div>
          </aside>
        </div>

        {unlocked && (
          <button type="button" className="hunt-mobile-cta" onClick={() => setPhase("field")}>
            <Target size={18} /> Saha kartı <ArrowRight size={17} />
          </button>
        )}

        {phase === "field" && createPortal(
          <div className="hunt-final">
            <motion.div className="hunt-final__card" initial={{ scale: 0.94, y: 16 }} animate={{ scale: 1, y: 0 }}>
              <div className="hunt-final__chest"><TreasureChest size={86} /></div>
              <span className="eyebrow">SAHA KİLİDİ</span>
              <h2>{hunt.fieldTitle}</h2>
              <p>Hedefe ulaştın. Şimdi çevrendeki taşta, tabelada veya işaretli kartta saklı izi bul. Bu iz yalnızca burada görünür.</p>
              {fieldCode ? (
                <>
                  <div className="hunt-field-note">
                    <span className="hunt-field-note__stamp">İZ</span>
                    <p>{hunt.fieldNote}</p>
                  </div>
                  <div className="hunt-field-code">
                    <span>Son karakter</span>
                    <strong>{fieldCode}</strong>
                  </div>
                </>
              ) : (
                <Button variant="primary" size="lg" onClick={revealFieldCode}>
                  Saha kartını aç <ArrowRight size={17} />
                </Button>
              )}
              <div className="hunt-final__actions">
                <Button variant="primary" size="md" onClick={openCode} disabled={!fieldCode}>
                  Kasayı aç <ArrowRight size={15} />
                </Button>
                <Button variant="secondary" size="md" onClick={() => setPhase("hunt")}>Haritaya dön</Button>
              </div>
            </motion.div>
          </div>,
          modalRoot,
        )}

        {phase === "code" && createPortal(
          <div className="hunt-final">
            <motion.div className="hunt-final__card" initial={{ scale: 0.94, y: 16 }} animate={{ scale: 1, y: 0 }}>
              <div className="hunt-final__chest"><TreasureChest size={86} /></div>
              <span className="eyebrow">KASA ŞİFRESİ</span>
              <h2>Şifreyi tamamla.</h2>
              <p>Üç zihin aşaması ve saha kartındaki karakteri birleştir. Büyük/küçük harf fark etmez.</p>
              <div className="hunt-code-pieces">
                <span>ELİNDEKİ PARÇALAR · KARIŞIK</span>
                <div>
                  {[collected[1], hunt.fieldCode, collected[2], collected[0]].filter(Boolean).map((char, i) => (
                    <strong key={`${char}-${i}`} className={i === 1 ? "is-field" : ""}>{char}</strong>
                  ))}
                </div>
                <small>Yeşil parça saha kartından. Diğer üçünü zihin aşamalarının sırasına göre diz.</small>
              </div>
              <label className="hunt-code-input">
                <span>Şifre</span>
                <input
                  value={codeInput}
                  onChange={(e) => { setCodeInput(e.target.value.toUpperCase().slice(0, 4)); setCodeError(false); }}
                  placeholder="4 hane"
                  maxLength={4}
                  autoFocus
                  onKeyDown={(e) => { if (e.key === "Enter") submitCode(); }}
                />
              </label>
              {codeError && <p className="hunt-final__error"><X size={15} /> Kasa açılmadı. Parçaları kontrol et.</p>}
              <div className="hunt-final__actions">
                <Button variant="primary" size="lg" onClick={submitCode} disabled={codeInput.length < 4}>
                  Kasayı aç <ArrowRight size={17} />
                </Button>
                <Button variant="secondary" size="md" onClick={() => setPhase("hunt")}>Haritaya dön</Button>
              </div>
            </motion.div>
          </div>,
          modalRoot,
        )}
      </div>
    </PageTransition>
  );
}
