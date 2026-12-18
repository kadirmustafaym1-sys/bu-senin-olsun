import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bell, Check, MapPin, Sparkles, Star, Utensils, Mountain, Landmark } from "lucide-react";
import { Logo, StarMark, Badge } from "../components/UI";
import { useApp } from "../state/AppContext";

const interests = [
  { id: "tarih", label: "Tarih & kültür", icon: Landmark },
  { id: "lezzet", label: "Lezzet durakları", icon: Utensils },
  { id: "doga", label: "Doğa & Erciyes", icon: Mountain },
  { id: "alisveris", label: "Market & fırsat", icon: Star },
];

export default function Onboarding() {
  const { setOnboarded, onboarded, name } = useApp();
  const [step, setStep] = useState(0);
  const [localName, setLocalName] = useState(onboarded ? name : "");
  const [selected, setSelected] = useState<string[]>(["tarih", "lezzet"]);
  const [notify, setNotify] = useState(true);
  const navigate = useNavigate();

  const finish = () => {
    setOnboarded(localName);
    navigate("/app");
  };

  return (
    <div className="onboarding">
      <div className="onboarding__visual">
        <div className="onboarding__visual-top">
          <Logo light />
          <Badge tone="gold">
            <Sparkles size={13} /> KAYSERİ
          </Badge>
        </div>
        <div className="onboarding__art">
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <div className="onboarding__star">
            <StarMark size={92} />
          </div>
          <span className="onboarding__pin onboarding__pin--one"><MapPin size={18} /> Kale</span>
          <span className="onboarding__pin onboarding__pin--two"><MapPin size={18} /> Talas</span>
          <span className="onboarding__pin onboarding__pin--three"><MapPin size={18} /> Gesi</span>
        </div>
        <div className="onboarding__quote">
          <p>"Şehri bir turist gibi değil, bir oyuncu gibi gez."</p>
          <span>Bu Senin Olsun · Kayseri</span>
        </div>
      </div>

      <div className="onboarding__form">
        <div className="onboarding__form-top">
          <button type="button" className="back-link" onClick={() => navigate("/")}>
            <ArrowLeft size={16} /> Geri
          </button>
          <span className="onboarding__step">{step + 1} / 3</span>
        </div>

        <div className="onboarding__progress">
          <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>

        {step === 0 && (
          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="onboarding__pane">
            <span className="eyebrow">HOŞ GELDİN</span>
            <h1>Seni nasıl çağıralım?</h1>
            <p>Liderlik tablosunda ve ödüllerinde görünecek ad. İstersen sonra değiştirebilirsin.</p>
            <label className="field">
              <span>Adın</span>
              <input
                autoFocus
                value={localName}
                onChange={(e) => setLocalName(e.target.value)}
                placeholder="Örn. Kaan"
                maxLength={24}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && localName.trim()) setStep(1);
                }}
              />
            </label>
            <button
              type="button"
              className="btn btn--primary btn--lg btn--full"
              disabled={!localName.trim()}
              onClick={() => setStep(1)}
            >
              Devam et <ArrowRight size={17} />
            </button>
            <button type="button" className="text-link text-link--center" onClick={() => setStep(1)}>
              Misafir olarak devam et
            </button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="onboarding__pane">
            <span className="eyebrow">ROTANI SEÇ</span>
            <h1>Neyin peşindesin?</h1>
            <p>İlgilendiğin rotaları seç; sana uygun görevleri öne çıkaralım.</p>
            <div className="interest-grid">
              {interests.map((item) => {
                const active = selected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`interest-card ${active ? "is-active" : ""}`}
                    onClick={() =>
                      setSelected((prev) =>
                        prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id],
                      )
                    }
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                    {active && <Check size={16} className="interest-card__check" />}
                  </button>
                );
              })}
            </div>
            <div className="onboarding__actions">
              <button type="button" className="btn btn--secondary btn--lg" onClick={() => setStep(0)}>
                <ArrowLeft size={16} /> Geri
              </button>
              <button type="button" className="btn btn--primary btn--lg" onClick={() => setStep(2)}>
                Devam et <ArrowRight size={17} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="onboarding__pane">
            <span className="eyebrow">SON ADIM</span>
            <h1>Hazırsın, {localName.trim() || "Gezgin"}.</h1>
            <p>İlk görevin seni Kayseri Kalesi'nin gölgesine götürecek. Bildirimleri açarsan yeni görevleri kaçırmazsın.</p>

            <label className="switch-row">
              <span className="switch-row__icon"><Bell size={18} /></span>
              <span className="switch-row__copy">
                <strong>Görev bildirimleri</strong>
                <small>Yeni görev, kampanya ve ödüller.</small>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={notify}
                className={`switch ${notify ? "is-on" : ""}`}
                onClick={() => setNotify((v) => !v)}
              >
                <span />
              </button>
            </label>

            <div className="onboarding__summary">
              <div>
                <span>Başlangıç puanı</span>
                <strong>1.240</strong>
              </div>
              <div>
                <span>Seçilen rota</span>
                <strong>{selected.length} ilgi alanı</strong>
              </div>
              <div>
                <span>Şehir</span>
                <strong>Kayseri</strong>
              </div>
            </div>

            <div className="onboarding__actions">
              <button type="button" className="btn btn--secondary btn--lg" onClick={() => setStep(1)}>
                <ArrowLeft size={16} /> Geri
              </button>
              <button type="button" className="btn btn--primary btn--lg" onClick={finish}>
                Kayseri'yi keşfet <ArrowRight size={17} />
              </button>
            </div>
            <p className="fine-print">
              Devam ederek <Link to="/yasal#kosullar">katılım koşullarını</Link> ve <Link to="/yasal#kvkk">KVKK aydınlatma metnini</Link> kabul etmiş olursun.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
