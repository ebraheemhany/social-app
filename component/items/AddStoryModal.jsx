"use client";
import { useI18n } from "@/context/LangContext";
import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ImageIcon, Type, Video, X } from "lucide-react";
import Modal from "./Modal";

export default function AddStoryModal({ onClose, onPost, isPosting }) {
  const { t } = useI18n();
  const [step, setStep] = useState("choose");
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [textContent, setTextContent] = useState("");
  const [textBg, setTextBg] = useState(
    "linear-gradient(160deg,#0a72cc,#0b2f5c)",
  );
  const fileRef = useRef();

  const bgs = [
    "linear-gradient(160deg,#0a72cc,#0b2f5c)",
    "linear-gradient(160deg,#0f7a6c,#0a3a3f)",
    "linear-gradient(160deg,#c2492f,#5c1f2b)",
    "linear-gradient(160deg,#96406b,#3a1f4a)",
    "linear-gradient(160deg,#8a5d10,#3f2712)",
    "linear-gradient(160deg,#3b4a66,#121826)",
  ];

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleChooseFile = (type) => {
    fileRef.current.accept = type === "image" ? "image/*" : "video/*";
    fileRef.current.value = "";
    setStep(type);
    fileRef.current.click();
  };

  const handlePost = () => {
    const formData = new FormData();

    if (step === "text") {
      formData.append("textContent", textContent);
      formData.append("backgroundColor", textBg);
    } else {
      formData.append("media", file); // ✅ نفس اسم الـ field في الـ backend
    }

    onPost(formData);
  };

  const reset = () => {
    setStep("choose");
    setPreview(null);
    setFile(null);
  };

  const options = [
    { key: "image", label: "Photo", icon: ImageIcon, tint: "text-mint" },
    { key: "video", label: "Video", icon: Video, tint: "text-coral" },
    { key: "text", label: "Text", icon: Type, tint: "text-sky" },
  ];

  const canPost =
    (step === "text" && textContent.trim()) ||
    ((step === "image" || step === "video") && file);

  return (
    <Modal title="New story" onClose={onClose} className="max-w-sm">
      <input
        ref={fileRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      {step === "choose" && (
        <div className="grid grid-cols-3 gap-3">
          {options.map(({ key, label, icon: Icon, tint }) => (
            <button
              key={key}
              onClick={() =>
                key === "text" ? setStep("text") : handleChooseFile(key)
              }
              className="flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-2xl bg-raised text-sm font-semibold transition-colors hover:bg-line"
            >
              <Icon size={26} className={tint} />
              {t(label)}
            </button>
          ))}
        </div>
      )}

      {(step === "image" || step === "video") &&
        (preview ? (
          <div className="relative h-[380px] w-full overflow-hidden rounded-xl bg-canvas">
            {step === "image" ? (
              <Image
                src={preview}
                alt={t("Story preview")}
                fill
                className="object-contain"
              />
            ) : (
              <video
                src={preview}
                controls
                className="h-full w-full object-contain"
              />
            )}
            <button
              onClick={() => {
                setPreview(null);
                setFile(null);
              }}
              aria-label={t("Remove media")}
              className="absolute top-2 end-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => handleChooseFile(step)}
            className="flex h-52 w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line text-sm text-mute transition-colors hover:border-sky hover:text-ink"
          >
            {step === "image" ? <ImageIcon size={28} /> : <Video size={28} />}
            {t(step === "image" ? "Choose a photo" : "Choose a video")}
          </button>
        ))}

      {step === "text" && (
        <>
          <div
            className="flex h-64 w-full flex-col justify-center rounded-xl p-5"
            style={{ background: textBg }}
          >
            <textarea
              autoFocus
              dir="auto"
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder={t("Write something")}
              aria-label={t("Story text")}
              maxLength={150}
              className="field-sizing-content max-h-full w-full resize-none bg-transparent text-center text-xl font-semibold text-white outline-none placeholder:text-white/70"
            />
          </div>
          <div className="mt-4 flex items-center gap-2.5">
            {bgs.map((bg, i) => (
              <button
                key={bg}
                onClick={() => setTextBg(bg)}
                aria-label={t("Background {n}", { n: i + 1 })}
                aria-pressed={textBg === bg}
                className={`size-7 rounded-full ${
                  textBg === bg
                    ? "ring-2 ring-white ring-offset-2 ring-offset-surface"
                    : ""
                }`}
                style={{ background: bg }}
              />
            ))}
            <span className="ms-auto text-xs text-faint tabular-nums">
              {textContent.length}/150
            </span>
          </div>
        </>
      )}

      {step !== "choose" && (
        <div className="mt-5 flex gap-2">
          <button onClick={reset} className="btn btn-quiet min-h-11">
            <ArrowLeft size={16} className="rtl:rotate-180" />
            {t("Back")}
          </button>
          <button
            onClick={handlePost}
            disabled={!canPost || isPosting}
            className="btn btn-primary min-h-11 flex-1"
          >
            {isPosting ? t("Sharing...") : t("Share story")}
          </button>
        </div>
      )}
    </Modal>
  );
}
