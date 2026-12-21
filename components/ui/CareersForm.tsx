"use client";

import { useRef, useState, FormEvent, ChangeEvent } from "react";
import Button from "@/components/ui/Button";

type Status = "idle" | "sent" | "error";

const MAX_CV_BYTES = 3 * 1024 * 1024;

export default function CareersForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [cvName, setCvName] = useState<string>("");
  const cvInputRef = useRef<HTMLInputElement>(null);

  const handleCvChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCvName(e.target.files?.[0]?.name ?? "");
  };

  const clearCv = () => {
    if (cvInputRef.current) cvInputRef.current.value = "";
    setCvName("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const cv = formData.get("cv");
    if (cv instanceof File && cv.size > MAX_CV_BYTES) {
      setStatus("error");
      setErrorMsg("CV file is too large (max 3MB).");
      return;
    }

    setStatus("sent");

    fetch("/api/careers", {
      method: "POST",
      body: formData,
    }).catch((err) => {
      console.error("Careers submit failed:", err);
    });
  };

  if (status === "sent") {
    return (
      <div className="text-center py-12">
        <h3 className="text-[24px] font-medium text-black mb-3">
          Thank you for reaching out.
        </h3>
        <p className="text-[16px] text-black/55">
          We&apos;ll review your application and get back to you.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full bg-white border border-black/12 rounded-lg px-4 py-3 text-[15px] text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-smida-blue/30 focus:border-smida-blue/40 transition-all";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-[560px] mx-auto"
      encType="multipart/form-data"
    >
      <div className="flex flex-col gap-4 mb-6">
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className={inputClasses}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className={inputClasses}
        />
        <input
          type="url"
          name="linkedin"
          placeholder="LinkedIn profile (URL)"
          required
          className={inputClasses}
        />
        <input
          type="text"
          name="role"
          placeholder="Role of interest"
          required
          className={inputClasses}
        />
        <div className="flex flex-col gap-2">
          <span className="text-[13px] text-black/55">
            CV upload (PDF, max 3MB)
          </span>
          <input
            ref={cvInputRef}
            type="file"
            name="cv"
            accept=".pdf,.doc,.docx"
            required
            onChange={handleCvChange}
            className="sr-only"
          />
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => cvInputRef.current?.click()}
              className="bg-smida-blue/10 text-smida-blue text-[13px] font-medium px-4 py-2 rounded-md hover:bg-smida-blue/15 transition-colors cursor-pointer"
            >
              {cvName ? "Choose different file" : "Choose file"}
            </button>
            {cvName && (
              <div className="flex items-center gap-2 text-[14px] text-black/70 min-w-0">
                <span className="truncate">{cvName}</span>
                <button
                  type="button"
                  onClick={clearCv}
                  aria-label="Remove file"
                  className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full text-black/50 hover:text-red-600 hover:bg-black/5 transition-colors cursor-pointer"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
        <textarea
          name="message"
          placeholder="Why are you interested in Smida?"
          required
          rows={4}
          className={`${inputClasses} resize-none`}
        />
      </div>

      {status === "error" && (
        <p className="text-red-600 text-[14px] mb-4">
          {errorMsg || "Something went wrong. Please try again."}
        </p>
      )}

      <div className="flex justify-center">
        <Button type="submit" variant="primary" size="lg">
          Start a conversation
        </Button>
      </div>
    </form>
  );
}
