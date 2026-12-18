import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BrowserQRCodeReader, type IScannerControls } from "@zxing/browser";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Keyboard,
  QrCode,
  ScanLine,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { Badge, Button, LinkButton, PageTransition } from "../components/UI";
import { campaign, missions } from "../data/mock";
import { useApp } from "../state/AppContext";

type Mode = "camera" | "manual";
type Result =
  | { kind: "campaign"; title: string; points: number; message: string }
  | { kind: "mission"; title: string; points: number; message: string }
  | { kind: "error"; message: string };

export default function Scan() {
  const { addScan, completeMission, toast, completed } = useApp();
  const [params] = useSearchParams();
  const missionId = params.get("mission");
  const mission = missions.find((m) => m.id === missionId);
  const [mode, setMode] = useState<Mode>("camera");
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsRef = useRef<IScannerControls | null>(null);

  const stopCamera = () => {
    controlsRef.current?.stop();
    controlsRef.current = null;
    setCameraOn(false);
  };

  useEffect(() => {
    return () => {
      controlsRef.current?.stop();
    };
  }, []);

  const handleCode = async (raw: string) => {
    const code = raw.trim().toUpperCase();
    setBusy(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 450));

    if (code.startsWith("GOREV-")) {
      const id = code.replace("GOREV-", "").toLowerCase();
      const target = missions.find((m) => m.id === id);
      if (!target) {
        setResult({ kind: "error", message: "Görev kodu bulunamadı. Kodu kontrol et." });
        setBusy(false);
        return;
      }
      const already = completed.includes(target.id);
      if (!already) completeMission(target);
      else toast("Bu görevi daha önce tamamladın.", "info");
      setResult({
        kind: "mission",
        title: target.title,
        points: target.points,
        message: already
          ? "Bu görevi daha önce tamamlamıştın. Tekrar denemek için başka bir görev seç."
          : "Görev saha kodun doğrulandı. Puanın hesabına eklendi.",
      });
      stopCamera();
      setBusy(false);
      return;
    }

    if (code === campaign.code) {
      const res = addScan(code);
      if (res.ok) {
        setResult({
          kind: "campaign",
          title: "Yıldız Ürün · Usta Kayseri",
          points: 200,
          message: res.message,
        });
        stopCamera();
      } else {
        setResult({ kind: "error", message: res.message });
      }
      setBusy(false);
      return;
    }

    setResult({
      kind: "error",
      message: "Bu kod tanınmadı. Etiketteki kodu kontrol et veya demo kodunu dene.",
    });
    setBusy(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    if (!videoRef.current) return;
    try {
      const reader = new BrowserQRCodeReader();
      setCameraOn(true);
      controlsRef.current = await reader.decodeFromVideoDevice(
        undefined,
        videoRef.current,
        (scanResult) => {
          if (scanResult) {
            const text = scanResult.getText();
            controlsRef.current?.stop();
            setCameraOn(false);
            void handleCode(text);
          }
        },
      );
    } catch (err) {
      setCameraOn(false);
      setCameraError(
        "Kamera açılamadı. Tarayıcı izinlerini kontrol et veya kodu elle gir. (Prototipte demo kodunu kullanabilirsin.)",
      );
    }
  };

  const fillDemo = () => {
    const demo = mission ? `GOREV-${mission.id}` : campaign.code;
    setManualCode(demo);
    setMode("manual");
    toast("Demo kodu hazır. Gönder'e bas.", "info");
  };

  return (
    <PageTransition>
      <div className="scan-page">
        <div className="scan-head">
          <button type="button" className="back-link" onClick={() => window.history.back()}>
            <ArrowLeft size={16} /> Geri
          </button>
          <Badge tone={mission ? "gold" : "terracotta"}>
            {mission ? `GÖREV: ${mission.title.toUpperCase()}` : "YILDIZ ÜRÜN"}
          </Badge>
        </div>

        <div className="scan-layout">
          <div className="scan-main">
            <div className="scan-title">
              <span className="eyebrow">KOD DOĞRULAMA</span>
              <h1>{mission ? "Saha kodunu okut." : "Yıldızı okut."}</h1>
              <p>
                {mission
                  ? "Görev noktasındaki kodu tara; puanın hesabına eklensin."
                  : "Yıldız etiketindeki QR kodu kameraya göster veya kodu elle gir."}
              </p>
            </div>

            <div className="scan-tabs">
              <button
                type="button"
                className={mode === "camera" ? "is-active" : ""}
                onClick={() => setMode("camera")}
              >
                <Camera size={16} /> Kamera
              </button>
              <button
                type="button"
                className={mode === "manual" ? "is-active" : ""}
                onClick={() => setMode("manual")}
              >
                <Keyboard size={16} /> Kod gir
              </button>
            </div>

            {mode === "camera" ? (
              <div className="scanner">
                <div className={`scanner__stage ${cameraOn ? "is-on" : ""}`}>
                  <video ref={videoRef} className="scanner__video" muted playsInline />
                  {!cameraOn && (
                    <div className="scanner__placeholder">
                      <span className="scanner__orb"><QrCode size={38} /></span>
                      <strong>Kamera kapalı</strong>
                      <p>QR kodu okutmak için kamerayı aç.</p>
                      <Button variant="primary" size="md" onClick={startCamera}>
                        <Camera size={16} /> Kamerayı aç
                      </Button>
                    </div>
                  )}
                  {cameraOn && (
                    <>
                      <div className="scanner__frame">
                        <span className="scanner__corner scanner__corner--tl" />
                        <span className="scanner__corner scanner__corner--tr" />
                        <span className="scanner__corner scanner__corner--bl" />
                        <span className="scanner__corner scanner__corner--br" />
                        <span className="scanner__line" />
                      </div>
                      <div className="scanner__hint"><ScanLine size={15} /> Kodu çerçeveye hizala</div>
                      <button type="button" className="scanner__stop" onClick={stopCamera}>
                        Kamerayı kapat
                      </button>
                    </>
                  )}
                </div>
                {cameraError && (
                  <div className="scanner__error">
                    <X size={15} /> {cameraError}
                  </div>
                )}
                <div className="scanner__help">
                  <span><QrCode size={15} /> QR kod etiketin üzerinde</span>
                  <button type="button" className="text-link" onClick={fillDemo}>
                    Demo kodunu kullan
                  </button>
                </div>
              </div>
            ) : (
              <div className="manual-scan">
                <label className="field">
                  <span>Etiketteki kod</span>
                  <input
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                    placeholder="Örn. YILDIZ38"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && manualCode.trim()) void handleCode(manualCode);
                    }}
                  />
                </label>
                <Button
                  variant="primary"
                  size="lg"
                  disabled={!manualCode.trim() || busy}
                  onClick={() => void handleCode(manualCode)}
                >
                  {busy ? "Doğrulanıyor..." : "Kodu doğrula"} <ArrowRight size={17} />
                </Button>
                <button type="button" className="text-link" onClick={fillDemo}>
                  Demo kodunu doldur
                </button>
                <p className="fine-print">
                  Demo kodları: <code>YILDIZ38</code> (kampanya) veya <code>GOREV-kale</code> (görev).
                </p>
              </div>
            )}

            <div className="scan-tips">
              <div><span>01</span><p>Kodu doğrudan etiketin üzerinde bul.</p></div>
              <div><span>02</span><p>Işık yetersizse kodu elle gir.</p></div>
              <div><span>03</span><p>Her kod tek kullanımlıktır.</p></div>
            </div>
          </div>

          <aside className="scan-side">
            <div className="scan-side__card">
              <span className="eyebrow">NASIL ÇALIŞIR?</span>
              <h3>Üç saniyede doğrula.</h3>
              <ol>
                <li><span>1</span> Yıldızlı ürünü bul.</li>
                <li><span>2</span> Etiketteki QR'ı tara.</li>
                <li><span>3</span> Kasada kuponu göster.</li>
              </ol>
              <Badge tone="green"><Check size={12} /> Kura yok</Badge>
            </div>
            <div className="scan-side__note">
              <Sparkles size={18} />
              <p>
                Selfie zorunlu değil. Ödül için ürün fotoğrafı ve kod yeterli.
              </p>
            </div>
          </aside>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div className="scan-result-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div
                className={`scan-result scan-result--${result.kind}`}
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 10 }}
              >
                <button type="button" className="scan-result__close" onClick={() => setResult(null)} aria-label="Kapat">
                  <X size={18} />
                </button>
                <span className="scan-result__icon">
                  {result.kind === "error" ? <X size={30} /> : <Star size={30} />}
                </span>
                {result.kind === "error" ? (
                  <>
                    <span className="eyebrow">DOĞRULANAMADI</span>
                    <h2>Kod çalışmadı.</h2>
                    <p>{result.message}</p>
                    <Button variant="secondary" size="md" onClick={() => setResult(null)}>
                      Tekrar dene
                    </Button>
                  </>
                ) : (
                  <>
                    <span className="eyebrow">DOĞRULANDI</span>
                    <h2>{result.title}</h2>
                    <p>{result.message}</p>
                    <div className="scan-result__stats">
                      <div><strong>+{result.points}</strong><span>puan</span></div>
                      <div><strong>1</strong><span>doğrulama</span></div>
                    </div>
                    <div className="scan-result__actions">
                      <LinkButton to="/app/oduller" variant="primary" size="md">
                        Ödüllerime git <ArrowRight size={16} />
                      </LinkButton>
                      <Button variant="secondary" size="md" onClick={() => setResult(null)}>
                        Yeni kod tara
                      </Button>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
