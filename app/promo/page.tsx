"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Gift,
  Copy,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Zap,
  Palette,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=app.pwhs.crystalscan";

interface StatsData {
  total: number;
  claimed: number;
  remaining: number;
}

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
}

declare global {
  interface Window {
    onTelegramAuth: (user: TelegramUser) => void;
  }
}

export default function PromoPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [claimedCode, setClaimedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [isAlreadyClaimed, setIsAlreadyClaimed] = useState(false);
  const [showRetrieveWidget, setShowRetrieveWidget] = useState(false);

  useEffect(() => {
    window.onTelegramAuth = (user: TelegramUser) => {
      handleClaimWithTelegram(user);
    };
  }, []);

  // Dynamically load Telegram widget only when the retrieve section is expanded
  useEffect(() => {
    if (showRetrieveWidget && containerRef.current && !containerRef.current.firstChild) {
      const script = document.createElement("script");
      script.src = "https://telegram.org/js/telegram-widget.js?22";
      script.setAttribute("data-telegram-login", "grabifyz_bot");
      script.setAttribute("data-size", "large");
      script.setAttribute("data-onauth", "onTelegramAuth(user)");
      script.setAttribute("data-request-access", "write");
      script.async = true;
      containerRef.current.appendChild(script);
    }
  }, [showRetrieveWidget]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/claim-code");
      const data = await res.json();
      setStats(data);
    } catch {
      // silently fail
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleClaimWithTelegram = async (user: TelegramUser) => {
    setIsLoading(true);
    setError(null);
    setClaimedCode(null);
    setIsAlreadyClaimed(false);

    try {
      const res = await fetch("/api/claim-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409 && data.alreadyClaimed && data.code) {
          setClaimedCode(data.code);
          setIsAlreadyClaimed(true);
          fetchStats();
        } else {
          setError(
            data.error || "The promotion has ended. No new claims are accepted."
          );
        }
        return;
      }

      setClaimedCode(data.code);
      fetchStats();
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (claimedCode) {
      await navigator.clipboard.writeText(claimedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-4 left-4 right-4 mx-auto max-w-7xl bg-background/80 backdrop-blur-lg z-50 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-foreground group-hover:-translate-x-1 transition-all" />
            <Image
              src="/icon.png"
              alt="Crystal Scan Icon"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <span className="font-bold text-xl tracking-tight">Crystal Scan</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-zinc-400" />
              Event Ended
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-16 md:pt-40 md:pb-24 px-4">
        <div className="w-full max-w-lg">
          {/* Header Badge & Title */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-[11px] md:text-xs font-bold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              <span>Chương trình đã kết thúc</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Promotion <span className="text-blue-600">Has Ended</span>
            </h1>
            <p className="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md mx-auto">
              Chương trình tặng mã khuyến mãi Crystal Scan Pro đã chính thức kết thúc vào ngày <strong>31/08/2026</strong>. Cảm ơn sự quan tâm và ủng hộ của bạn!
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-background p-6 sm:p-8 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800 mb-6">
            {!claimedCode ? (
              <div className="flex flex-col items-center text-center">
                {/* Visual Icon */}
                <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50 flex items-center justify-center mb-5 text-blue-600 dark:text-blue-400">
                  <Gift className="w-8 h-8 opacity-80" />
                </div>

                <h2 className="text-xl font-bold mb-2">Trải nghiệm Crystal Scan</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 max-w-sm">
                  Bạn vẫn có thể tải và trải nghiệm miễn phí ứng dụng quét mã QR & Barcode thông minh ngay trên Google Play.
                </p>

                {/* Primary CTA: Google Play */}
                <div className="w-full flex flex-col gap-3">
                  <a
                    href={GOOGLE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 bg-foreground text-background rounded-xl font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-sm cursor-pointer"
                  >
                    <FaGooglePlay className="w-4 h-4" />
                    Tải ứng dụng trên Google Play
                  </a>

                  <Link
                    href="/"
                    className="w-full h-11 border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center gap-2 font-medium text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all text-zinc-600 dark:text-zinc-400"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Quay về Trang chủ
                  </Link>
                </div>

                {/* Retrieve previously claimed code section */}
                <div className="w-full mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    onClick={() => setShowRetrieveWidget((prev) => !prev)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-zinc-500 hover:text-foreground transition-colors py-1 cursor-pointer"
                  >
                    <span>Bạn đã nhận mã trước đó? Tra cứu lại mã</span>
                    {showRetrieveWidget ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {showRetrieveWidget && (
                    <div className="mt-4 pt-4 border-t border-dashed border-zinc-200 dark:border-zinc-800">
                      {error && (
                        <div className="mb-4 flex items-start gap-2.5 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-xs text-left">
                          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="flex flex-col items-center justify-center min-h-[90px]">
                        {isLoading ? (
                          <div className="flex flex-col items-center text-zinc-500">
                            <Loader2 className="w-6 h-6 animate-spin mb-2 text-blue-500" />
                            <p className="text-xs font-medium">Đang kiểm tra tài khoản...</p>
                          </div>
                        ) : (
                          <>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3 text-center">
                              Đăng nhập Telegram để xem lại mã bạn đã nhận:
                            </p>
                            <div
                              ref={containerRef}
                              className="flex justify-center scale-105 origin-center transition-transform"
                            />
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Success / Claimed code display state */
              <div className="text-center py-2">
                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h2 className="text-xl font-bold mb-2">
                  {isAlreadyClaimed ? "Mã của bạn 🌟" : "Chúc mừng bạn! 🎉"}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
                  Dưới đây là mã khuyến mãi bạn đã nhận. Bạn có thể sao chép và kích hoạt trên Google Play.
                </p>

                {/* Code display */}
                <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl p-4 mb-5">
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium uppercase tracking-wider mb-2">
                    Promotion Code
                  </p>
                  <p className="font-mono text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400 tracking-widest break-all select-all">
                    {claimedCode}
                  </p>
                </div>

                {/* Copy button */}
                <button
                  onClick={copyToClipboard}
                  className="w-full h-11 border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center gap-2 font-semibold text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all active:scale-[0.98] cursor-pointer mb-3"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Sao chép mã
                    </>
                  )}
                </button>

                {/* Redeem link */}
                <a
                  href="https://play.google.com/redeem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:underline transition-colors font-medium"
                >
                  Kích hoạt mã trên Google Play →
                </a>
              </div>
            )}
          </div>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800/80">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold mb-0.5">Quét siêu tốc</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                Nhận diện QR & Barcode chuẩn xác tức thì.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800/80">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
                <Palette className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold mb-0.5">Design Studio</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                Tùy biến màu sắc, logo & kiểu dáng mã.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800/80">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold mb-0.5">Không quảng cáo</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                Trải nghiệm mượt mà, tập trung làm việc.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800/80">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold mb-0.5">Bảo mật tuyệt đối</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                Không thu thập dữ liệu nhạy cảm.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Image
              src="/icon.png"
              alt="Crystal Scan Icon"
              width={24}
              height={24}
              className="rounded-md"
            />
            <span className="font-bold text-lg tracking-tight">Crystal Scan</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-500 dark:text-zinc-400 font-medium">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <a
              href="mailto:nguyenquangminh570@gmail.com"
              className="hover:text-foreground transition-colors"
            >
              Support
            </a>
          </div>
          <p className="text-sm text-zinc-400">
            © 2026 Crystal Scan. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
