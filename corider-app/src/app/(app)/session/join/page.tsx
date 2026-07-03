"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, QrCode } from "lucide-react";
import { Button } from "@/components/ui";

export default function JoinSessionPage() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);

  function handleCodeChange(index: number, value: string) {
    if (value.length > 1) value = value[value.length - 1];
    const newCode = [...code];
    newCode[index] = value.toUpperCase();
    setCode(newCode);
    // Auto-focus next input
    if (value && index < 5) {
      const next = document.getElementById(`code-${index + 1}`);
      next?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prev = document.getElementById(`code-${index - 1}`);
      prev?.focus();
    }
  }

  function handleJoin() {
    const sessionCode = code.join("");
    if (sessionCode.length === 6) {
      router.push(`/ride/${sessionCode}`);
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").toUpperCase().slice(0, 6);
    const newCode = [...code];
    for (let i = 0; i < pasted.length; i++) {
      newCode[i] = pasted[i];
    }
    setCode(newCode);
    if (pasted.length === 6) {
      const last = document.getElementById("code-5");
      last?.focus();
    }
  }

  return (
    <div className="px-4 md:px-6 max-w-lg mx-auto py-4 space-y-8">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="p-2 -ml-2 hover:bg-surface-container-high rounded-full transition-colors">
          <ArrowLeft size={20} className="text-primary" />
        </Link>
        <h1 className="text-xl font-bold text-primary">Join Session</h1>
      </div>

      {/* Code Input */}
      <div className="space-y-3 text-center">
        <h2 className="text-lg font-semibold text-on-surface">
          Enter Session Code
        </h2>
        <div className="flex gap-2 justify-center" onPaste={handlePaste}>
          {code.map((digit, i) => (
            <input
              key={i}
              id={`code-${i}`}
              type="text"
              value={digit}
              onChange={(e) => handleCodeChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              maxLength={1}
              className="w-12 h-14 text-center text-xl font-bold rounded-xl border-2 border-outline-variant bg-surface text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          ))}
        </div>
        <button className="text-sm text-secondary font-medium">Paste</button>
      </div>

      <div className="flex items-center gap-3 text-on-surface-variant text-sm">
        <div className="flex-1 h-px bg-outline-variant" />
        OR
        <div className="flex-1 h-px bg-outline-variant" />
      </div>

      {/* QR Code */}
      <div className="text-center space-y-3">
        <h2 className="text-lg font-semibold text-on-surface">
          Scan QR Code
        </h2>
        <div className="w-48 h-48 mx-auto bg-surface-container rounded-2xl border border-outline-variant flex items-center justify-center">
          <QrCode size={80} className="text-outline" />
        </div>
      </div>

      <Button
        fullWidth
        size="lg"
        onClick={handleJoin}
        disabled={code.join("").length !== 6}
      >
        Join Session
      </Button>
    </div>
  );
}
