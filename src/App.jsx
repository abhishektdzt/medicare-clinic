import React, { useState, useEffect, useMemo, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  Home,
  User,
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  LogIn,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Star,
  Heart,
  Activity,
  FileText,
  MessageSquare,
  Send,
  Shield,
  Settings,
  Sun,
  Moon,
  Play,
  Phone,
  Mail,
  MapPin,
  Stethoscope,
  Award,
  BarChart2,
  TrendingUp,
  Info,
  HelpCircle,
  Check,
  Sparkles,
  Building,
  Briefcase,
  Zap,
  Headphones,
  Download,
  Filter,
  Bell,
  RefreshCw,
  Camera,
} from 'lucide-react';

// ============================================================================
// CONSTANTS, CLINIC SCHEDULE & SEEDED DATA (medcare_clinic_saas_v23)
// ============================================================================

const STORAGE_KEY = 'medcare_clinic_saas_v23';
const TODAY_ISO = '2026-12-23';

const HERO_CLINIC_BG =
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80';

const CLINIC_SCHEDULE = {
  openTime: '09:00 AM',
  closeTime: '07:00 PM',
  weeklyOff: 'Sunday',
  emergencyPhone: '112 / 108',
  receptionPhone: '+91 712 245 8800',
  email: 'care@medicare.in',
  address: 'Civil Lines, Nagpur, Maharashtra',
  holidays: [
    { date: '2026-12-25', name: 'Christmas Day' },
    { date: '2027-01-01', name: "New Year's Day" },
    { date: '2027-01-26', name: 'Republic Day' },
  ],
};

const DEMO_VIDEO_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MediCare – Animated Demo Video</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Inter', sans-serif; background: #040c18; color: #ffffff; overflow-x: hidden; margin: 0; }
    .scene {
      position: absolute; inset: 0; display: flex; flex-direction: column;
      align-items: center; justify-content: center; padding: 1.5rem;
      opacity: 0; pointer-events: none; transform: scale(0.92) translateY(22px);
      transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .scene.active { opacity: 1; pointer-events: auto; transform: scale(1) translateY(0); }
    @keyframes adSweep {
      0% { transform: translateX(-120%) skewX(-18deg); opacity: 0; }
      40% { opacity: 0.18; }
      100% { transform: translateX(220%) skewX(-18deg); opacity: 0; }
    }
    .ad-shimmer {
      position: absolute; inset: 0; width: 35%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
      animation: adSweep 6.5s ease-in-out infinite; pointer-events: none;
    }
    .ad-grid {
      background-image: radial-gradient(rgba(148, 163, 184, 0.18) 1px, transparent 1px);
      background-size: 26px 26px;
    }
    @keyframes floatOrb { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(18px, -22px) scale(1.08); } }
    .orb { animation: floatOrb 8s ease-in-out infinite; }
    @keyframes ecgDraw { 0% { stroke-dashoffset: 600; opacity: 0.4; } 60% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0.85; } }
    .ecg-line { stroke-dasharray: 600; stroke-dashoffset: 600; animation: ecgDraw 2.6s ease-in-out infinite; }
    @keyframes softBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
    .bob { animation: softBob 3.2s ease-in-out infinite; }
    @keyframes slideCard { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-8px); } }
    .slide-hint { animation: slideCard 3.5s ease-in-out infinite; }
  </style>
</head>
<body class="min-h-screen flex flex-col justify-between bg-[#040c18] text-white">
  <header class="w-full px-4 pt-3 pb-1.5 flex items-center justify-between">
    <div class="flex items-center gap-2">
      <div class="w-7 h-7 rounded-lg bg-[#1D56C9] flex items-center justify-center shadow-lg">
        <svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      <div class="text-xs font-extrabold tracking-tight">Medi<span class="text-sky-400">Care</span> <span class="text-slate-400 font-medium">· Official Demo</span></div>
    </div>
    <span id="sceneBadge" class="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-sky-300">Scene 1 / 7</span>
  </header>

  <main class="flex-1 w-full px-4 py-1 flex flex-col justify-center">
    <div class="ad-grid relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-gradient-to-br from-[#081930] via-[#0B2240] to-[#0E2F5A]">
      <div class="orb absolute -top-20 -left-16 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"></div>
      <div class="orb absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" style="animation-delay:2s;"></div>
      <div class="ad-shimmer"></div>

      <section class="scene active">
        <div class="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div class="sm:col-span-5 flex justify-center">
            <div class="bob relative w-48 h-48 rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 border border-amber-400/30 shadow-2xl flex flex-col items-center justify-center p-3">
              <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold">8:00 AM</span>
              <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[10px] font-bold">101°F</span>
              <svg viewBox="0 0 120 120" class="w-28 h-28 mt-2">
                <circle cx="60" cy="48" r="24" fill="#F1C27D"/>
                <path d="M36 42 Q60 18 84 42 Q80 28 60 28 Q40 28 36 42Z" fill="#1E293B"/>
                <rect x="46" y="34" width="28" height="8" rx="3" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1"/>
                <circle cx="51" cy="50" r="2.5" fill="#1E293B"/>
                <circle cx="69" cy="50" r="2.5" fill="#1E293B"/>
                <path d="M52 62 Q60 56 68 62" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M32 108 C32 80 88 80 88 108Z" fill="#334155"/>
              </svg>
              <div class="text-xs font-bold text-white">Aarav Mehta</div>
              <div class="text-[10px] text-slate-400">Feeling unwell &amp; worried</div>
            </div>
          </div>
          <div class="sm:col-span-7 text-center sm:text-left space-y-2.5">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">Chapter 1 · The Problem</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold leading-tight">Morning fever, knee pain &amp; <span class="text-amber-300">long clinic queues.</span></h1>
            <p class="text-xs text-slate-300 leading-relaxed">Aarav wakes up feeling unwell. Calling busy clinics and waiting in long paper-slip queues only adds to his stress.</p>
          </div>
        </div>
      </section>

      <section class="scene">
        <div class="text-center max-w-xl space-y-4">
          <svg viewBox="0 0 320 60" class="w-60 sm:w-72 mx-auto">
            <polyline class="ecg-line" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" points="0,30 70,30 92,30 108,8 126,52 146,16 164,38 182,30 320,30"/>
          </svg>
          <h1 class="text-4xl sm:text-5xl font-black tracking-tight">Medi<span class="text-sky-400">Care</span></h1>
          <p class="text-base font-semibold text-sky-200">Mini Clinic Management System</p>
          <p class="text-xs text-slate-300 max-w-md mx-auto">Health. Care. Always. — Connecting Admins, Doctors, and Patients seamlessly on one unified, modern platform.</p>
        </div>
      </section>

      <section class="scene">
        <div class="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div class="sm:col-span-6 space-y-2.5 text-center sm:text-left">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-[11px] font-bold uppercase tracking-wider">Instant Discovery</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold leading-tight">Swipe &amp; Discover <span class="text-sky-400">Top Specialists</span></h2>
            <p class="text-xs text-slate-300">Right on the MediCare home page, Aarav swipes through verified doctors to check their specialization, rating, timings, and consultation fee in seconds.</p>
          </div>
          <div class="sm:col-span-6 flex justify-center">
            <div class="slide-hint w-64 rounded-2xl bg-white/10 backdrop-blur-md border border-white/25 p-4 shadow-2xl space-y-3">
              <div class="flex items-center justify-between text-[11px]">
                <span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">★ 4.9 Rating</span>
                <span class="text-slate-300 font-semibold">1 / 6</span>
              </div>
              <div class="h-24 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex flex-col items-center justify-center text-white">
                <div class="text-2xl font-black">PS</div>
                <div class="text-[10px] opacity-90">Dermatology</div>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-xs font-bold">Dr. Priya Sharma</div>
                  <div class="text-[10px] text-sky-300">Clinical Dermatologist</div>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-[#1D56C9] text-[11px] font-bold">₹600</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="scene">
        <div class="w-full max-w-3xl text-center space-y-4">
          <div>
            <h2 class="text-2xl font-extrabold">6 Dedicated <span class="text-sky-400">Specialists</span></h2>
            <p class="text-[11px] text-slate-300 mt-0.5">Comprehensive healthcare across every major department</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
            <div class="p-3 rounded-xl bg-white/10 border border-white/15"><div class="text-xs font-bold">Dr. Priya Sharma</div><div class="text-[10px] text-emerald-300">Dermatology</div><div class="text-[10px] text-slate-300 mt-0.5">₹600 · ★ 4.9</div></div>
            <div class="p-3 rounded-xl bg-white/10 border border-white/15"><div class="text-xs font-bold">Dr. Amit Sharma</div><div class="text-[10px] text-sky-300">General Medicine</div><div class="text-[10px] text-slate-300 mt-0.5">₹500 · ★ 4.8</div></div>
            <div class="p-3 rounded-xl bg-white/10 border border-white/15"><div class="text-xs font-bold">Dr. Rahul Mehta</div><div class="text-[10px] text-teal-300">Orthopedics</div><div class="text-[10px] text-slate-300 mt-0.5">₹700 · ★ 4.7</div></div>
            <div class="p-3 rounded-xl bg-white/10 border border-white/15"><div class="text-xs font-bold">Dr. Neha Kapoor</div><div class="text-[10px] text-blue-300">Cardiology</div><div class="text-[10px] text-slate-300 mt-0.5">₹800 · ★ 4.9</div></div>
            <div class="p-3 rounded-xl bg-white/10 border border-white/15"><div class="text-xs font-bold">Dr. Rohan Verma</div><div class="text-[10px] text-violet-300">Pediatrics</div><div class="text-[10px] text-slate-300 mt-0.5">₹550 · ★ 4.8</div></div>
            <div class="p-3 rounded-xl bg-white/10 border border-white/15"><div class="text-xs font-bold">Dr. Kavita Nair</div><div class="text-[10px] text-amber-300">Neurology</div><div class="text-[10px] text-slate-300 mt-0.5">₹900 · ★ 4.9</div></div>
          </div>
        </div>
      </section>

      <section class="scene">
        <div class="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
          <div class="space-y-2.5 text-center sm:text-left">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">24/7 Smart Support</span>
            <h2 class="text-2xl font-extrabold leading-tight">Instant Booking &amp; <span class="text-sky-400">AI Assistant</span></h2>
            <p class="text-xs text-slate-300">Duplicate-slot conflict protection blocks double bookings automatically, while the AI Assistant answers in English, Hindi, and Hinglish.</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/20 p-3.5 space-y-2 text-[11px]">
            <div class="flex justify-end"><span class="px-3 py-1.5 rounded-2xl rounded-br-sm bg-[#1D56C9] text-white">Cardiology doctor available?</span></div>
            <div class="flex justify-start"><span class="px-3 py-1.5 rounded-2xl rounded-bl-sm bg-slate-900/80 border border-white/15 text-slate-100">Yes! <strong>Dr. Neha Kapoor</strong> (Cardiology) is available Mon–Fri, 10 AM – 5 PM. Fee: <strong>₹800</strong>.</span></div>
            <div class="text-emerald-300 text-[10px] font-semibold">✓ Slot 11:30 AM confirmed — No conflicts</div>
          </div>
        </div>
      </section>

      <section class="scene">
        <div class="w-full max-w-3xl text-center space-y-4">
          <h2 class="text-2xl font-extrabold">3 Secure <span class="text-sky-400">Role-Themed Portals</span></h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-2xl bg-gradient-to-br from-[#0B2240] to-[#1D56C9] border border-blue-400/30 shadow-xl">
              <div class="text-xs font-extrabold">Admin Portal</div>
              <p class="text-[10px] text-blue-100 mt-1">Live KPIs, trend &amp; donut charts, doctor CRUD &amp; activity feed.</p>
            </div>
            <div class="p-4 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0D9488] border border-emerald-400/30 shadow-xl">
              <div class="text-xs font-extrabold">Doctor Portal</div>
              <p class="text-[10px] text-emerald-100 mt-1">Approve or reject visits and save digital diagnosis &amp; notes.</p>
            </div>
            <div class="p-4 rounded-2xl bg-gradient-to-br from-[#312E81] to-[#7C3AED] border border-violet-400/30 shadow-xl">
              <div class="text-xs font-extrabold">Patient Portal</div>
              <p class="text-[10px] text-violet-100 mt-1">Book conflict-free visits and view complete medical history.</p>
            </div>
          </div>
          <p class="text-[11px] text-slate-300">Strict email validation, strong unique passwords &amp; 5-attempt brute-force lockout.</p>
        </div>
      </section>

      <section class="scene">
        <div class="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div class="sm:col-span-5 flex justify-center">
            <div class="bob relative w-48 h-48 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 border border-emerald-400/40 shadow-2xl flex flex-col items-center justify-center p-3">
              <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-emerald-500/30 border border-emerald-300/40 text-emerald-200 text-[10px] font-bold">Recovered!</span>
              <svg viewBox="0 0 120 120" class="w-28 h-28 mt-1">
                <circle cx="60" cy="48" r="24" fill="#F1C27D"/>
                <path d="M36 42 Q60 18 84 42 Q80 28 60 28 Q40 28 36 42Z" fill="#1E293B"/>
                <circle cx="51" cy="48" r="2.5" fill="#1E293B"/>
                <circle cx="69" cy="48" r="2.5" fill="#1E293B"/>
                <path d="M49 58 Q60 69 71 58" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>
                <path d="M32 108 C32 80 88 80 88 108Z" fill="#0D9488"/>
              </svg>
              <div class="text-xs font-bold text-white">Aarav is Smiling Again</div>
              <div class="text-[10px] text-emerald-200">Treated smoothly with MediCare</div>
            </div>
          </div>
          <div class="sm:col-span-7 text-center sm:text-left space-y-2.5">
            <h1 class="text-4xl font-black tracking-tight">Medi<span class="text-sky-400">Care</span></h1>
            <p class="text-base font-semibold text-emerald-300">Health. Care. Always.</p>
            <p class="text-xs text-slate-200">Smart, secure, and effortless healthcare — connecting doctors, patients, and clinics all in one place.</p>
            <div class="pt-1 flex flex-wrap justify-center sm:justify-start gap-2 text-[11px] font-bold">
              <span class="px-3 py-1 rounded-full bg-white/10 border border-white/20">Book</span>
              <span class="px-3 py-1 rounded-full bg-white/10 border border-white/20">Manage</span>
              <span class="px-3 py-1 rounded-full bg-[#1D56C9] border border-blue-400/40">Care</span>
            </div>
          </div>
        </div>
      </section>

      <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pt-6 pb-3 text-center pointer-events-none">
        <p id="subtitleText" class="text-[11px] sm:text-xs font-medium text-white max-w-2xl mx-auto leading-relaxed"></p>
      </div>
    </div>
  </main>

  <footer class="w-full px-4 pb-3 pt-1.5 space-y-2">
    <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
      <div id="progressBar" class="h-full bg-gradient-to-r from-[#1D56C9] to-sky-400 transition-all duration-500" style="width: 14%;"></div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
      <div class="flex items-center gap-1.5">
        <button id="prevBtn" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-semibold">◀ Prev</button>
        <button id="playPauseBtn" class="px-3 py-1 rounded-lg bg-[#1D56C9] hover:bg-blue-600 font-bold">⏸ Pause</button>
        <button id="nextBtn" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-semibold">Next ▶</button>
        <button id="restartBtn" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-semibold">↻ Restart</button>
      </div>
      <div class="flex items-center gap-1.5">
        <button id="voiceBtn" class="px-2.5 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 font-semibold">🔊 Voice: ON</button>
        <button id="bgmBtn" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-semibold">🎵 BGM: OFF</button>
      </div>
    </div>
  </footer>

  <script>
    const scenes = Array.from(document.querySelectorAll('.scene'));
    const subtitleText = document.getElementById('subtitleText');
    const sceneBadge = document.getElementById('sceneBadge');
    const progressBar = document.getElementById('progressBar');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const restartBtn = document.getElementById('restartBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    const bgmBtn = document.getElementById('bgmBtn');

    const captions = [
      "It is 8 AM, and Aarav wakes up with a fever and knee pain. Thinking about long clinic queues only makes his morning harder.",
      "Then he discovers MediCare — a modern Mini Clinic Management System that connects Admins, Doctors, and Patients on one seamless platform.",
      "Right on the home page, Aarav swipes through the interactive Sliding Doctors Window to check specializations, ratings, and consultation fees instantly.",
      "MediCare brings together 6 dedicated specialists across Dermatology, General Medicine, Orthopedics, Cardiology, Pediatrics, and Neurology.",
      "With duplicate-slot conflict protection and a built-in AI Assistant in English, Hindi, and Hinglish, booking the right doctor takes just seconds.",
      "Three secure, color-coded portals empower Admins, Doctors, and Patients — backed by strict validation, strong passwords, and brute-force lockout protection.",
      "Today, Aarav is healthy and smiling again. Smart, secure, and effortless healthcare — MediCare. Health. Care. Always."
    ];

    let current = 0, playing = true, voiceOn = true, bgmOn = false, speechToken = 0, advanceTimer = null, audioCtx = null, bgmInterval = null;
    function clearAdvanceTimer() { if (advanceTimer) { clearTimeout(advanceTimer); advanceTimer = null; } }
    function scheduleNextScene(delayMs) {
      clearAdvanceTimer();
      if (!playing) return;
      advanceTimer = setTimeout(() => {
        if (!playing) return;
        if (current < scenes.length - 1) showScene(current + 1);
        else { playing = false; playPauseBtn.textContent = '▶ Replay'; }
      }, delayMs);
    }
    function speakCaption(text) {
      if (!('speechSynthesis' in window) || !voiceOn || !playing) { scheduleNextScene(6500); return; }
      clearAdvanceTimer();
      window.speechSynthesis.cancel();
      const myToken = ++speechToken;
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.93; utter.pitch = 1.06; utter.volume = 1;
      const voices = window.speechSynthesis.getVoices();
      const indianFemaleRegex = /neerja|heera|veena|raveena|kavya|ananya|isha|aditi|swara|lekha|female/i;
      const preferred =
        voices.find((v) => /en[-_]IN/i.test(v.lang) && indianFemaleRegex.test(v.name)) ||
        voices.find((v) => /en[-_]IN/i.test(v.lang) && !/ravi|prabhat|male/i.test(v.name)) ||
        voices.find((v) => /en-GB|en-US/i.test(v.lang) && /aria|jenny|samantha|zira|female/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) { utter.voice = preferred; utter.lang = preferred.lang; }
      utter.onend = () => { if (myToken !== speechToken || !playing) return; scheduleNextScene(950); };
      utter.onerror = () => { if (myToken !== speechToken || !playing) return; scheduleNextScene(6000); };
      window.speechSynthesis.speak(utter);
    }
    function showScene(index) {
      current = Math.max(0, Math.min(scenes.length - 1, index));
      scenes.forEach((sc, i) => sc.classList.toggle('active', i === current));
      subtitleText.textContent = captions[current];
      sceneBadge.textContent = 'Scene ' + (current + 1) + ' / ' + scenes.length;
      progressBar.style.width = (((current + 1) / scenes.length) * 100) + '%';
      if (playing) speakCaption(captions[current]);
    }
    playPauseBtn.onclick = () => {
      playing = !playing;
      if (playing) { playPauseBtn.textContent = '⏸ Pause'; if (current === scenes.length - 1) showScene(0); else speakCaption(captions[current]); }
      else { playPauseBtn.textContent = '▶ Play'; clearAdvanceTimer(); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }
    };
    prevBtn.onclick = () => showScene((current - 1 + scenes.length) % scenes.length);
    nextBtn.onclick = () => showScene((current + 1) % scenes.length);
    restartBtn.onclick = () => { playing = true; playPauseBtn.textContent = '⏸ Pause'; showScene(0); };
    voiceBtn.onclick = () => {
      voiceOn = !voiceOn;
      voiceBtn.textContent = voiceOn ? '🔊 Voice: ON' : '🔇 Voice: OFF';
      voiceBtn.className = voiceOn ? 'px-2.5 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 font-semibold' : 'px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-semibold';
      if (!voiceOn && 'speechSynthesis' in window) { window.speechSynthesis.cancel(); scheduleNextScene(6500); }
      else if (voiceOn && playing) speakCaption(captions[current]);
    };
    bgmBtn.onclick = () => {
      bgmOn = !bgmOn;
      if (bgmOn) {
        bgmBtn.textContent = '🎵 BGM: ON'; bgmBtn.classList.replace('bg-white/10', 'bg-sky-600/90');
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const notes = [261.63, 329.63, 392.0, 493.88]; let step = 0;
          const playNote = () => {
            if (!bgmOn || !audioCtx) return;
            const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
            osc.type = 'sine'; osc.frequency.value = notes[step++ % notes.length];
            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 0.6);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.4);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(); osc.stop(audioCtx.currentTime + 2.5);
          };
          playNote(); bgmInterval = setInterval(playNote, 2600);
        } catch (e) {}
      } else {
        bgmBtn.textContent = '🎵 BGM: OFF'; bgmBtn.classList.replace('bg-sky-600/90', 'bg-white/10');
        if (bgmInterval) clearInterval(bgmInterval); bgmInterval = null;
      }
    };
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
    showScene(0);
  </script>
</body>
</html>`;

const WELCOME_MESSAGE = `Hi! 👋 Welcome to MediCare!

I'm your MediCare AI Assistant. How can I help you today? 😊

You can ask me about:
- 👨‍⚕️ Doctors and their specializations
- 📅 Appointment booking and timings
- 🏥 Clinic opening hours and holidays
- 💊 Consultation-related information
- 📋 Your appointments and clinic services

Feel free to ask me anything related to MediCare!`;

const DEPARTMENTS = [
  'Cardiology',
  'Dermatology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
  'General Medicine',
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM',
];

const AVATAR_TONES = [
  'from-blue-600 to-indigo-600',
  'from-emerald-600 to-teal-600',
  'from-sky-600 to-blue-700',
  'from-violet-600 to-purple-700',
  'from-slate-700 to-slate-900',
  'from-teal-600 to-cyan-700',
];

const INITIAL_STATE = {
  users: [
    { id: 'u-admin-1', name: 'Abhishek Chavhan', email: 'admin@clinic.com', password: 'MedAdm#9042', role: 'admin', phone: '+91 712 245 8800', tone: 'from-[#0B2240] to-blue-800' },
    { id: 'u-doc-1', name: 'Dr. Priya Sharma', email: 'priya.sharma@clinic.com', password: 'PsDerma#84', role: 'doctor', doctorId: 'd-1', phone: '+91 98230 41201', tone: 'from-emerald-600 to-teal-600' },
    { id: 'u-doc-2', name: 'Dr. Amit Sharma', email: 'amit.sharma@clinic.com', password: 'AsGenMed#72', role: 'doctor', doctorId: 'd-2', phone: '+91 98230 41202', tone: 'from-blue-600 to-indigo-600' },
    { id: 'u-doc-3', name: 'Dr. Rahul Mehta', email: 'rahul.mehta@clinic.com', password: 'RmOrtho#91', role: 'doctor', doctorId: 'd-3', phone: '+91 98230 41203', tone: 'from-teal-600 to-cyan-700' },
    { id: 'u-doc-4', name: 'Dr. Neha Kapoor', email: 'neha.kapoor@clinic.com', password: 'NkCardio#55', role: 'doctor', doctorId: 'd-4', phone: '+91 98230 41204', tone: 'from-sky-600 to-blue-700' },
    { id: 'u-doc-5', name: 'Dr. Rohan Verma', email: 'rohan.verma@clinic.com', password: 'RvPediat#38', role: 'doctor', doctorId: 'd-5', phone: '+91 98230 41205', tone: 'from-violet-600 to-purple-700' },
    { id: 'u-doc-6', name: 'Dr. Kavita Nair', email: 'kavita.nair@clinic.com', password: 'KnNeuro#64', role: 'doctor', doctorId: 'd-6', phone: '+91 98230 41206', tone: 'from-slate-700 to-slate-900' },
    { id: 'u-pat-1', name: 'Aarav Mehta', email: 'aarav@example.com', password: 'AaravM#2026', role: 'patient', patientId: 'p-1', phone: '+91 91234 56780', tone: 'from-blue-500 to-indigo-600' },
    { id: 'u-pat-2', name: 'Neha Verma', email: 'neha@example.com', password: 'NehaV#2026', role: 'patient', patientId: 'p-2', phone: '+91 98220 11223', tone: 'from-purple-500 to-indigo-600' },
  ],
  doctors: [
    { id: 'd-1', name: 'Dr. Priya Sharma', email: 'priya.sharma@clinic.com', phone: '+91 98230 41201', department: 'Dermatology', specialization: 'Clinical Dermatologist', fee: 600, rating: 4.9, availability: ['Mon', 'Wed', 'Fri', 'Sat'], timeRange: '10:30 AM – 06:00 PM', active: true, tone: 'from-emerald-600 to-teal-600', photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80' },
    { id: 'd-2', name: 'Dr. Amit Sharma', email: 'amit.sharma@clinic.com', phone: '+91 98230 41202', department: 'General Medicine', specialization: 'General Physician', fee: 500, rating: 4.8, availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], timeRange: '09:00 AM – 04:00 PM', active: true, tone: 'from-blue-600 to-indigo-600', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80' },
    { id: 'd-3', name: 'Dr. Rahul Mehta', email: 'rahul.mehta@clinic.com', phone: '+91 98230 41203', department: 'Orthopedics', specialization: 'Orthopedic Specialist', fee: 700, rating: 4.7, availability: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat'], timeRange: '10:30 AM – 05:30 PM', active: true, tone: 'from-teal-600 to-cyan-700', photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80' },
    { id: 'd-4', name: 'Dr. Neha Kapoor', email: 'neha.kapoor@clinic.com', phone: '+91 98230 41204', department: 'Cardiology', specialization: 'Interventional Cardiologist', fee: 800, rating: 4.9, availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], timeRange: '10:00 AM – 05:00 PM', active: true, tone: 'from-sky-600 to-blue-700', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80' },
    { id: 'd-5', name: 'Dr. Rohan Verma', email: 'rohan.verma@clinic.com', phone: '+91 98230 41205', department: 'Pediatrics', specialization: 'Child Specialist', fee: 550, rating: 4.8, availability: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'], timeRange: '09:30 AM – 03:30 PM', active: true, tone: 'from-violet-600 to-purple-700', photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80' },
    { id: 'd-6', name: 'Dr. Kavita Nair', email: 'kavita.nair@clinic.com', phone: '+91 98230 41206', department: 'Neurology', specialization: 'Consultant Neurologist', fee: 900, rating: 4.9, availability: ['Mon', 'Tue', 'Wed', 'Thu'], timeRange: '11:00 AM – 05:00 PM', active: true, tone: 'from-slate-700 to-slate-900', photo: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=700&q=80' },
  ],
  patients: [
    { id: 'p-1', name: 'Aarav Mehta', email: 'aarav@example.com', phone: '+91 91234 56780', dob: '1998-05-14', age: 28, gender: 'Male', bloodGroup: 'O+', address: '42 Civil Lines, Nagpur, Maharashtra', tone: 'from-blue-500 to-indigo-600', photo: null },
    { id: 'p-2', name: 'Neha Verma', email: 'neha@example.com', phone: '+91 98220 11223', dob: '1994-11-22', age: 32, gender: 'Female', bloodGroup: 'B+', address: '18 Kothrud, Pune, Maharashtra', tone: 'from-purple-500 to-indigo-600', photo: null },
  ],
  appointments: [
    { id: 'apt-101', patientId: 'p-1', doctorId: 'd-2', appointmentDate: '2026-12-23', appointmentTime: '11:30 AM', reason: 'General consultation and routine blood pressure check', status: 'pending' },
    { id: 'apt-102', patientId: 'p-2', doctorId: 'd-4', appointmentDate: '2026-12-23', appointmentTime: '12:00 PM', reason: 'Cardiology follow-up and ECG report review', status: 'approved' },
    { id: 'apt-103', patientId: 'p-1', doctorId: 'd-3', appointmentDate: '2026-12-20', appointmentTime: '10:30 AM', reason: 'Knee joint discomfort evaluation after running', status: 'completed' },
    { id: 'apt-104', patientId: 'p-2', doctorId: 'd-1', appointmentDate: '2026-12-24', appointmentTime: '03:00 PM', reason: 'Seasonal skin rash and hydration guidance', status: 'pending' },
  ],
  consultations: [
    {
      id: 'con-1',
      appointmentId: 'apt-103',
      doctorId: 'd-3',
      patientId: 'p-1',
      diagnosis: 'Mild Patellar Tendon Strain',
      notes: 'Swelling minimal. Advised 10 days rest from running, ice pack twice daily, and gentle stretching.',
      prescription: '1. Topical Diclofenac Gel — Twice daily\n2. Calcium + Vitamin D3 — Once daily\n(Demo prescription only)',
    },
  ],
  activities: [
    { id: 'act-1', text: 'Appointment requested by Aarav Mehta', time: 'Today, 10:15 AM', type: 'appointment' },
    { id: 'act-2', text: 'Appointment approved for Neha Verma', time: 'Today, 09:45 AM', type: 'approved' },
    { id: 'act-3', text: 'Consultation saved by Dr. Rahul Mehta', time: '20 Dec, 11:10 AM', type: 'consultation' },
  ],
  messages: [
    { id: 'msg-1', name: 'Riya Deshmukh', email: 'riya.d@example.com', message: 'Is Dr. Priya Sharma available this Friday afternoon for a skin consultation?', time: 'Today, 10:40 AM', read: false },
  ],
};

// ============================================================================
// HELPERS (Image Upload -> Base64, Validation, Storage)
// ============================================================================

const readImageFile = (file, onSuccess, onError) => {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    onError('Please select a valid image file (JPG, PNG, WebP).');
    return;
  }
  if (file.size > 1.5 * 1024 * 1024) {
    onError('Image size must be under 1.5 MB so it saves smoothly in browser storage.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => onSuccess(reader.result);
  reader.onerror = () => onError('Could not read the selected image.');
  reader.readAsDataURL(file);
};

const WEAK_PASSWORDS = ['password@123', 'doctor@123', '12345678', 'admin123', 'password', 'qwerty123', 'welcome123'];

function validateStrongPassword(password) {
  if (!password || password.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return 'Password must include letters, numbers, and a special character (e.g. #, @, !).';
  }
  if (WEAK_PASSWORDS.includes(password.toLowerCase().trim())) {
    return 'This password is too common. Please choose a unique strong password.';
  }
  return '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || '').trim());
}

function isValidPhone(phone) {
  const digits = (phone || '').replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}

function generateId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function getInitials(name) {
  if (!name) return 'MC';
  return name.replace(/^Dr\.\s*/i, '').trim().split(/\s+/).map((part) => (part ? part[0] : '')).join('').slice(0, 2).toUpperCase();
}

function calcAge(dob) {
  if (!dob) return 26;
  const birth = new Date(dob);
  const now = new Date(TODAY_ISO);
  if (Number.isNaN(birth.getTime())) return 26;
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;
  return age > 0 ? age : 1;
}

function safeReadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    if (value === null || value === undefined) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

// ============================================================================
// TRAINED MEDICARE AI ASSISTANT ENGINE
// ============================================================================

const SPECIALTY_KEYWORDS = {
  Dermatology: ['skin', 'derma', 'dermatologist', 'acne', 'hair', 'rash', 'twacha', 'chamdi'],
  Cardiology: ['heart', 'cardio', 'cardiologist', 'bp', 'blood pressure', 'dil'],
  Pediatrics: ['child', 'kid', 'baby', 'pediatric', 'pediatrician', 'bachcha', 'bacche'],
  Orthopedics: ['bone', 'joint', 'knee', 'ortho', 'orthopedic', 'fracture', 'haddi', 'back pain'],
  Neurology: ['brain', 'nerve', 'neuro', 'neurologist', 'migraine', 'headache', 'sar dard', 'dimag'],
  'General Medicine': ['general', 'fever', 'cold', 'cough', 'bukhar', 'sardi', 'checkup', 'physician'],
};

function getMediCareReply(rawInput, context) {
  const { user = null, doctors = [], patients = [], appointments = [] } = context;
  const text = rawInput.toLowerCase().trim();

  if (/(password|jwt|token|secret|hash|env|private record|other patient)/.test(text)) {
    return 'For security and privacy reasons, I cannot share passwords, tokens, or private patient records. Please contact MediCare reception if you need account assistance.';
  }
  if (/(emergency|chest pain|heart attack|cant breathe|can't breathe|severe bleeding|unconscious|stroke)/.test(text)) {
    return `⚠️ This sounds urgent! I am a clinic assistant, not a doctor. Please seek immediate medical attention or call emergency services (${CLINIC_SCHEDULE.emergencyPhone}) right away.`;
  }
  if (/(diagnose|medicine|tablet|dosage|dose|which medicine|kya dawai|dawai batao|stop medicine)/.test(text)) {
    return 'I am a clinic information assistant, not a doctor — so I cannot diagnose diseases, prescribe medicines, or change dosages. Please book a consultation with a qualified MediCare specialist.';
  }
  if (/^(hi|hii|hiii|hello|hey|namaste|namaskar|good morning|good afternoon|good evening|hlo)\b[!. ]*$/.test(text)) {
    const first = user && user.name ? ` ${user.name.split(' ')[0]}` : '';
    return `Hi${first}! 👋 Welcome to MediCare! How can I help you today? 😊 You can ask about doctors, timings, clinic holidays, or booking an appointment.`;
  }
  if (/(thank|thanks|thx|shukriya|dhanyawad|bye|goodbye|see you|that's all)/.test(text)) {
    return "You're most welcome! 😊\nThank you for choosing MediCare.\nStay safe, take care of your health and get well soon! 💙";
  }

  if (user && user.role === 'admin') {
    if (/(how many|total|count|kitne).*(doctor)/.test(text)) {
      const activeCount = doctors.filter((d) => d.active).length;
      return `There are currently ${doctors.length} registered doctors (${activeCount} active).`;
    }
    if (/(how many|total|count|kitne).*(patient)/.test(text)) {
      return `There are currently ${patients.length} registered patients.`;
    }
    if (/(how many|total|count|kitne|pending|completed).*(appointment)/.test(text)) {
      const pending = appointments.filter((a) => a.status === 'pending').length;
      const completed = appointments.filter((a) => a.status === 'completed').length;
      return `Live Appointment Summary:\n• Total: ${appointments.length}\n• Pending: ${pending}\n• Completed: ${completed}`;
    }
  }

  if (user && user.role === 'doctor') {
    const myApps = appointments.filter((a) => a.doctorId === user.doctorId);
    if (/(my appointment|today|pending|approved|kitne appointment|schedule)/.test(text)) {
      const todayCount = myApps.filter((a) => a.appointmentDate === TODAY_ISO).length;
      const pending = myApps.filter((a) => a.status === 'pending').length;
      const approved = myApps.filter((a) => a.status === 'approved').length;
      return `Your Live Schedule:\n• Today (${TODAY_ISO}): ${todayCount}\n• Pending Approval: ${pending}\n• Approved: ${approved}\n• Total Assigned: ${myApps.length}`;
    }
  }

  if (/(holiday|chutti|band|closed|festival)/.test(text)) {
    const list = CLINIC_SCHEDULE.holidays.map((h) => `• ${h.date} — ${h.name}`).join('\n');
    return `MediCare Clinic Holidays:\n• Weekly Off: Every ${CLINIC_SCHEDULE.weeklyOff}\n${list}`;
  }
  if (/(opening|closing|timing|hours|time|kab khulta|kab band)/.test(text)) {
    return `MediCare Clinic Timings:\n• Mon – Sat: ${CLINIC_SCHEDULE.openTime} – ${CLINIC_SCHEDULE.closeTime}\n• Sunday: Closed\n• Reception: ${CLINIC_SCHEDULE.receptionPhone}`;
  }
  if (/(book|appointment|kaise book|slot)/.test(text)) {
    return 'Booking an appointment is easy!\n1. Open the Find Doctors section.\n2. Select your preferred doctor.\n3. Choose an available date and time slot.\n4. Enter your consultation reason & confirm. 😊';
  }

  const activeDoctors = doctors.filter((d) => d.active);
  for (const [dept, keywords] of Object.entries(SPECIALTY_KEYWORDS)) {
    if (keywords.some((kw) => text.includes(kw))) {
      const matched = activeDoctors.filter((d) => d.department === dept);
      if (matched.length === 0) return `I don't see an active ${dept} specialist right now. Please contact reception (${CLINIC_SCHEDULE.receptionPhone}).`;
      return `Of course! 😊 Here are our available ${dept} specialists:\n\n` + matched.map((d) => `• ${d.name} (${d.specialization})\n  Fee: ₹${d.fee} | ${d.availability.join(', ')} | ${d.timeRange}`).join('\n\n');
    }
  }

  const byName = activeDoctors.filter((d) => {
    const clean = d.name.toLowerCase().replace(/^dr\.\s*/, '').trim();
    return clean.split(/\s+/).some((part) => part.length >= 4 && text.includes(part));
  });
  if (byName.length > 0) {
    return byName.map((d) => `${d.name}\n• Dept: ${d.department} (${d.specialization})\n• Fee: ₹${d.fee}\n• Available: ${d.availability.join(', ')} | ${d.timeRange}`).join('\n\n');
  }

  if (/(doctor list|all doctors|available doctors|kaunse doctor|fee|fees|new doctor|latest doctor)/.test(text)) {
    return `We currently have ${activeDoctors.length} active specialists:\n\n` + activeDoctors.map((d) => `• ${d.name} — ${d.department} (${d.specialization}) | ₹${d.fee}`).join('\n');
  }

  return `I don't have verified information about that right now. Please contact the MediCare reception team (${CLINIC_SCHEDULE.receptionPhone}) for confirmation.`;
}

// ============================================================================
// REUSABLE UI COMPONENTS
// ============================================================================

function MediCareLogo({ dark = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0 select-none">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${dark ? 'bg-blue-500/20 border border-blue-400/30' : 'bg-[#1D56C9]'}`}>
        <Heart className="w-5 h-5 text-white fill-white/20" />
      </div>
      <div className="text-left leading-none">
        <div className={`text-[18px] font-extrabold tracking-tight ${dark ? 'text-white' : 'text-[#0F172A]'}`}>
          Medi<span className={dark ? 'text-sky-300' : 'text-[#1D56C9]'}>Care</span>
        </div>
        <div className={`text-[10px] font-medium mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          Health. Care. Always.
        </div>
      </div>
    </div>
  );
}

function Avatar({ name, photo, tone = 'from-blue-600 to-indigo-600', size = 'w-10 h-10', textSize = 'text-xs' }) {
  const [imgFailed, setImgFailed] = useState(false);
  useEffect(() => { setImgFailed(false); }, [photo]);

  if (photo && !imgFailed) {
    return (
      <img
        src={photo}
        alt={name}
        onError={() => setImgFailed(true)}
        className={`${size} rounded-full object-cover object-top shrink-0 ring-2 ring-white shadow-sm`}
      />
    );
  }
  return (
    <div className={`${size} rounded-full bg-gradient-to-br ${tone} text-white font-bold ${textSize} flex items-center justify-center shrink-0 ring-2 ring-white shadow-sm select-none`}>
      {getInitials(name)}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    completed: 'bg-blue-50 text-blue-700 border-blue-200',
    rejected: 'bg-rose-50 text-rose-700 border-rose-200',
    cancelled: 'bg-slate-100 text-slate-600 border-slate-200',
    active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    inactive: 'bg-rose-50 text-rose-700 border-rose-200',
  };
  const label = status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${styles[status] || styles.cancelled}`}>
      {label}
    </span>
  );
}

function Modal({ title, subtitle, onClose, children, maxWidth = 'max-w-lg' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2240]/55 backdrop-blur-[2px]">
      <div className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden text-[#0F172A]`}>
        <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h3 className="text-base font-bold text-[#0F172A]">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

function Toast({ toast, onClose }) {
  if (!toast) return null;
  const isError = toast.type === 'error';
  return (
    <div className="fixed bottom-5 left-5 z-[60]">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-xs font-medium max-w-sm ${isError ? 'bg-rose-50 text-rose-900 border-rose-200' : 'bg-[#0B2240] text-white border-slate-700'}`}>
        {isError ? <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" /> : <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
        <span className="flex-1">{toast.message}</span>
        <button type="button" onClick={onClose} className="opacity-70 hover:opacity-100"><X className="w-3.5 h-3.5" /></button>
      </div>
    </div>
  );
}

function DoctorShowcaseSlider({ doctors, onSelectDoctor }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedMap, setFailedMap] = useState({});
  const touchStartX = useRef(0);

  const activeDocs = doctors.filter((d) => d.active);
  const count = activeDocs.length;

  useEffect(() => {
    if (count <= 1 || paused) return undefined;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % count), 3800);
    return () => clearInterval(timer);
  }, [count, paused]);

  if (count === 0) return null;
  const safeIndex = index % count;
  const current = activeDocs[safeIndex];

  const handlePrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setIndex((prev) => (prev + 1) % count);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta > 45) handlePrev();
        if (delta < -45) handleNext();
      }}
      className="relative w-full max-w-[360px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white/90 bg-slate-900 select-none"
    >
      <div className="relative h-[340px] sm:h-[370px] w-full">
        {current.photo && !failedMap[current.id] ? (
          <img
            src={current.photo}
            alt={current.name}
            onError={() => setFailedMap((prev) => ({ ...prev, [current.id]: true }))}
            className="w-full h-full object-cover object-top transition-all duration-500"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${current.tone} flex flex-col items-center justify-center text-white`}>
            <Stethoscope className="w-16 h-16 opacity-85 mb-2" />
            <span className="text-xl font-extrabold">{getInitials(current.name)}</span>
          </div>
        )}

        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0F172A] text-[11px] font-bold inline-flex items-center gap-1 shadow-sm">
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {current.rating || 4.8}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#0B2240]/75 backdrop-blur-md text-white text-[10px] font-semibold">
            {safeIndex + 1} / {count}
          </span>
        </div>

        {count > 1 && (
          <>
            <button type="button" onClick={handlePrev} className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#0F172A] flex items-center justify-center shadow-md"><ChevronLeft className="w-4 h-4" /></button>
            <button type="button" onClick={handleNext} className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#0F172A] flex items-center justify-center shadow-md"><ChevronRight className="w-4 h-4" /></button>
          </>
        )}

        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#0B2240]/80 backdrop-blur-md border border-white/15 p-3.5 text-white shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-extrabold truncate">{current.name}</p>
              <p className="text-[11px] text-sky-300 font-semibold truncate">{current.specialization}</p>
              <p className="text-[10px] text-slate-300 mt-0.5 truncate">{current.department} · {current.availability.join(', ')}</p>
            </div>
            <button type="button" onClick={() => onSelectDoctor && onSelectDoctor(current)} className="px-2.5 py-1.5 rounded-xl bg-[#1D56C9] hover:bg-blue-600 text-white text-[11px] font-bold shrink-0 shadow-sm">₹{current.fee}</button>
          </div>
          {count > 1 && (
            <div className="flex items-center justify-center gap-1.5 mt-2.5">
              {activeDocs.map((d, i) => (
                <button key={d.id} type="button" onClick={() => setIndex(i)} className={`h-1.5 rounded-full transition-all ${i === safeIndex ? 'w-5 bg-sky-300' : 'w-1.5 bg-white/40 hover:bg-white/70'}`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OverviewLineChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const patients = [42, 58, 55, 72, 80, 88, 95];
  const appointments = [28, 39, 36, 51, 56, 62, 68];
  const completed = [20, 31, 29, 44, 48, 55, 61];
  const maxVal = 110;
  const toPoints = (arr) => arr.map((v, i) => `${42 + i * 58},${148 - (v / maxVal) * 124}`).join(' ');
  return (
    <div className="w-full">
      <svg viewBox="0 0 430 185" className="w-full h-auto">
        {[0, 30, 60, 90].map((tick) => {
          const y = 148 - (tick / maxVal) * 124;
          return (
            <g key={tick}>
              <line x1="34" y1={y} x2="412" y2={y} stroke="#E2E8F0" strokeDasharray={tick === 0 ? '0' : '4 4'} />
              <text x="26" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B">{tick}</text>
            </g>
          );
        })}
        <polyline fill="none" stroke="#1D56C9" strokeWidth="2.5" points={toPoints(patients)} />
        <polyline fill="none" stroke="#10B981" strokeWidth="2.5" points={toPoints(appointments)} />
        <polyline fill="none" stroke="#F59E0B" strokeWidth="2.5" points={toPoints(completed)} />
        {days.map((d, i) => {
          const x = 42 + i * 58;
          return (
            <g key={d}>
              <circle cx={x} cy={148 - (patients[i] / maxVal) * 124} r="3.5" fill="#1D56C9" />
              <circle cx={x} cy={148 - (appointments[i] / maxVal) * 124} r="3.5" fill="#10B981" />
              <circle cx={x} cy={148 - (completed[i] / maxVal) * 124} r="3.5" fill="#F59E0B" />
              <text x={x} y="168" textAnchor="middle" fontSize="11" fill="#64748B" fontWeight="600">{d}</text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-500 mt-1">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#1D56C9]" /> Patients</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /> Appointments</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> Completed</span>
      </div>
    </div>
  );
}

function StatusDonutChart({ completed, pending, cancelled }) {
  const total = Math.max(completed + pending + cancelled, 1);
  const r = 52;
  const circ = 2 * Math.PI * r;
  const cDash = (completed / total) * circ;
  const pDash = (pending / total) * circ;
  const xDash = (cancelled / total) * circ;
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
          <circle cx="70" cy="70" r={r} fill="none" stroke="#F1F5F9" strokeWidth="18" />
          <circle cx="70" cy="70" r={r} fill="none" stroke="#10B981" strokeWidth="18" strokeDasharray={`${cDash} ${circ}`} strokeDashoffset={0} />
          <circle cx="70" cy="70" r={r} fill="none" stroke="#F59E0B" strokeWidth="18" strokeDasharray={`${pDash} ${circ}`} strokeDashoffset={-cDash} />
          <circle cx="70" cy="70" r={r} fill="none" stroke="#EF4444" strokeWidth="18" strokeDasharray={`${xDash} ${circ}`} strokeDashoffset={-(cDash + pDash)} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold text-[#0F172A]">{completed + pending + cancelled}</span>
          <span className="text-[10px] font-medium text-slate-500">Total</span>
        </div>
      </div>
      <div className="space-y-2 text-xs text-slate-700">
        <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /><span>Completed: <strong>{completed}</strong></span></div>
        <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /><span>Pending: <strong>{pending}</strong></span></div>
        <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" /><span>Cancelled / Rejected: <strong>{cancelled}</strong></span></div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [data, setData] = useState(() => safeReadStorage(STORAGE_KEY, INITIAL_STATE));
  const [currentUser, setCurrentUser] = useState(() => safeReadStorage(`${STORAGE_KEY}_user`, null));
  const [darkMode, setDarkMode] = useState(() => safeReadStorage(`${STORAGE_KEY}_dark`, false));

  const [publicView, setPublicView] = useState('landing');
  const [demoOpen, setDemoOpen] = useState(false);
  const [bgImgError, setBgImgError] = useState(false);
  const [loginRoleTab, setLoginRoleTab] = useState('admin');
  const [doctorAuthMode, setDoctorAuthMode] = useState('login');
  const [patientAuthMode, setPatientAuthMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [lockRemaining, setLockRemaining] = useState(0);

  // Forgot / Reset Password States (Email OTP Only)
  const [forgotMode, setForgotMode] = useState(false);
  const [resetStep, setResetStep] = useState('identify'); // 'identify' | 'verify' | 'newpwd'
  const [resetInput, setResetInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [resetUserId, setResetUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [readNotifIds, setReadNotifIds] = useState([]);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const [doctorSearch, setDoctorSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [patientSearch, setPatientSearch] = useState('');
  const [appointmentFilter, setAppointmentFilter] = useState('all');

  const [doctorModal, setDoctorModal] = useState(null);
  const [bookingModal, setBookingModal] = useState(null);
  const [patientDetailModal, setPatientDetailModal] = useState(null);
  const [consultationModal, setConsultationModal] = useState(null);

  const [regForm, setRegForm] = useState({ name: '', email: '', password: '', phone: '', dob: '', gender: 'Male', bloodGroup: 'O+', address: '' });
  const [docRegForm, setDocRegForm] = useState({ name: '', email: '', password: '', phone: '', department: DEPARTMENTS[0], specialization: '', fee: 600 });

  useEffect(() => { safeWriteStorage(STORAGE_KEY, data); }, [data]);
  useEffect(() => { safeWriteStorage(`${STORAGE_KEY}_user`, currentUser); }, [currentUser]);
  useEffect(() => { safeWriteStorage(`${STORAGE_KEY}_dark`, darkMode); }, [darkMode]);

  useEffect(() => {
    if (!lockUntil || lockUntil <= Date.now()) { setLockRemaining(0); return undefined; }
    const tick = () => {
      const secs = Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));
      setLockRemaining(secs);
      if (secs === 0) { setLockUntil(0); setFailedAttempts(0); setLoginError(''); }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [lockUntil]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const getDoctor = (id) => data.doctors.find((d) => d.id === id);
  const getPatient = (id) => data.patients.find((p) => p.id === id);
  const getConsultation = (aptId) => data.consultations.find((c) => c.appointmentId === aptId);

  const addActivity = (text, type = 'info') => {
    setData((prev) => ({
      ...prev,
      activities: [{ id: generateId('act'), text, time: 'Just now', type }, ...(prev.activities || []).slice(0, 9)],
    }));
  };

  const openRolePortal = (role, mode = 'login') => {
    setLoginRoleTab(role);
    setLoginError('');
    setForgotMode(false);
    setLoginForm({ email: '', password: '' });
    setShowPassword(false);
    if (role === 'doctor') setDoctorAuthMode(mode);
    if (role === 'patient') setPatientAuthMode(mode);
    setPublicView('auth');
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    if (lockUntil > Date.now()) {
      setLoginError(`Too many failed attempts. Please wait ${lockRemaining}s before trying again.`);
      return;
    }
    const cleanEmail = loginForm.email.toLowerCase().trim();
    if (!isValidEmail(cleanEmail)) {
      setLoginError('Please enter a valid email address (e.g. name@example.com).');
      return;
    }
    const matched = data.users.find((u) => u.role === loginRoleTab && u.email.toLowerCase() === cleanEmail && u.password === loginForm.password);
    if (!matched) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockUntil(Date.now() + 30000);
        setLoginError('5 failed attempts detected. Login locked for 30 seconds for security.');
      } else {
        setLoginError(`Invalid ${loginRoleTab} email or password. (${5 - nextAttempts} attempts remaining)`);
      }
      return;
    }
    setFailedAttempts(0);
    setLockUntil(0);
    setCurrentUser(matched);
    setActiveTab('dashboard');
    showToast(`Welcome back, ${matched.name}!`);
  };

  const handlePatientRegister = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!isValidEmail(regForm.email)) return setLoginError('Please enter a valid email address.');
    if (!isValidPhone(regForm.phone)) return setLoginError('Please enter a valid 10-digit phone number.');
    const pwdErr = validateStrongPassword(regForm.password);
    if (pwdErr) return setLoginError(pwdErr);
    if (data.users.some((u) => u.email.toLowerCase() === regForm.email.toLowerCase().trim())) return setLoginError('An account with this email already exists.');

    const patientId = generateId('p');
    const tone = AVATAR_TONES[data.patients.length % AVATAR_TONES.length];
    const newPatient = { id: patientId, name: regForm.name.trim(), email: regForm.email.trim(), phone: regForm.phone.trim(), dob: regForm.dob, age: calcAge(regForm.dob), gender: regForm.gender, bloodGroup: regForm.bloodGroup, address: regForm.address.trim() || 'Nagpur, Maharashtra', tone, photo: null };
    const newUser = { id: generateId('u'), name: newPatient.name, email: newPatient.email, password: regForm.password, role: 'patient', patientId, phone: newPatient.phone, tone };
    setData((prev) => ({ ...prev, patients: [newPatient, ...prev.patients], users: [...prev.users, newUser] }));
    addActivity(`New patient registered: ${newPatient.name}`, 'appointment');
    setCurrentUser(newUser);
    setActiveTab('dashboard');
    showToast('Patient account created successfully!');
  };

  const handleDoctorRegister = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!isValidEmail(docRegForm.email)) return setLoginError('Please enter a valid work email address.');
    if (!isValidPhone(docRegForm.phone)) return setLoginError('Please enter a valid 10-digit phone number.');
    const pwdErr = validateStrongPassword(docRegForm.password);
    if (pwdErr) return setLoginError(pwdErr);
    if (data.users.some((u) => u.email.toLowerCase() === docRegForm.email.toLowerCase().trim())) return setLoginError('An account with this email already exists.');

    const doctorId = generateId('d');
    const tone = AVATAR_TONES[data.doctors.length % AVATAR_TONES.length];
    const newDoctor = { id: doctorId, name: docRegForm.name.trim(), email: docRegForm.email.trim(), phone: docRegForm.phone.trim(), department: docRegForm.department, specialization: docRegForm.specialization.trim(), fee: Number(docRegForm.fee), rating: 4.8, availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], timeRange: '09:00 AM – 05:00 PM', active: true, tone, photo: null };
    const newUser = { id: generateId('u'), name: newDoctor.name, email: newDoctor.email, password: docRegForm.password, role: 'doctor', doctorId, phone: newDoctor.phone, tone };
    setData((prev) => ({ ...prev, doctors: [newDoctor, ...prev.doctors], users: [...prev.users, newUser] }));
    addActivity(`New doctor joined: ${newDoctor.name}`, 'approved');
    setCurrentUser(newUser);
    setActiveTab('dashboard');
    showToast('Doctor profile registered successfully!');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPublicView('landing');
    setLoginForm({ email: '', password: '' });
    setLoginError('');
    setForgotMode(false);
    showToast('Signed out safely.');
  };

  // --- FORGOT / RESET PASSWORD HANDLERS (EMAIL OTP ONLY VIA EMAILJS) ---
  const openForgotPassword = () => {
    setForgotMode(true);
    setResetStep('identify');
    setResetInput('');
    setGeneratedOtp('');
    setEnteredOtp('');
    setResetUserId(null);
    setNewPassword('');
    setConfirmPassword('');
    setLoginError('');
  };

  const handleSendResetOtp = async (e) => {
    e.preventDefault();
    setLoginError('');
    const inputClean = resetInput.trim().toLowerCase();

    if (!isValidEmail(inputClean)) {
      return setLoginError('Please enter a valid registered email address.');
    }

    const matchedUser = data.users.find(
      (u) => u.role === loginRoleTab && u.email.toLowerCase() === inputClean
    );

    if (!matchedUser) {
      return setLoginError(`No ${loginRoleTab} account found with this email address.`);
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(otp);
    setResetUserId(matchedUser.id);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      return setLoginError('EmailJS keys are missing in frontend/.env. Please configure VITE_EMAILJS_* values and restart Vite.');
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: matchedUser.email,
          to_name: matchedUser.name,
          otp_code: otp,
        },
        publicKey
      );
      setResetStep('verify');
      showToast('A 6-digit OTP has been sent to your registered email inbox.');
    } catch {
      setLoginError('Failed to send OTP email. Please verify your EmailJS Service ID, Template ID, and Public Key.');
    }
  };

  const handleVerifyResetOtp = (e) => {
    e.preventDefault();
    setLoginError('');
    if (enteredOtp.trim() !== generatedOtp) {
      return setLoginError('Invalid OTP. Please check your email inbox and try again.');
    }
    setResetStep('newpwd');
    showToast('OTP verified! Please set your new password.');
  };

  const handleCompletePasswordReset = (e) => {
    e.preventDefault();
    setLoginError('');
    const pwdErr = validateStrongPassword(newPassword);
    if (pwdErr) return setLoginError(pwdErr);
    if (newPassword !== confirmPassword) {
      return setLoginError('Passwords do not match.');
    }

    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === resetUserId ? { ...u, password: newPassword } : u
      ),
    }));

    setForgotMode(false);
    setResetStep('identify');
    setGeneratedOtp('');
    setEnteredOtp('');
    setNewPassword('');
    setConfirmPassword('');
    setLoginError('');
    showToast('Password reset successfully! Please sign in with your new password.');
  };

  const roleAppointments = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === 'doctor') return data.appointments.filter((a) => a.doctorId === currentUser.doctorId);
    if (currentUser.role === 'patient') return data.appointments.filter((a) => a.patientId === currentUser.patientId);
    return data.appointments;
  }, [data.appointments, currentUser]);

  const notifications = useMemo(() => {
    if (!currentUser) return [];
    const list = [];
    if (currentUser.role === 'admin') {
      (data.activities || []).slice(0, 6).forEach((act) => list.push({ id: act.id, title: act.text, time: act.time, type: act.type || 'info' }));
      (data.messages || []).filter((m) => !m.read).slice(0, 3).forEach((msg) => list.push({ id: `n-msg-${msg.id}`, title: `New message from ${msg.name}: "${msg.message.slice(0, 45)}..."`, time: msg.time, type: 'message' }));
    } else if (currentUser.role === 'doctor') {
      data.appointments.filter((a) => a.doctorId === currentUser.doctorId).forEach((apt) => {
        const pat = data.patients.find((p) => p.id === apt.patientId);
        if (apt.status === 'pending') list.push({ id: `n-doc-pend-${apt.id}`, title: `Pending approval: ${pat ? pat.name : 'Patient'} (${apt.appointmentDate}, ${apt.appointmentTime})`, time: 'Action required', type: 'pending' });
        else if (apt.status === 'approved') list.push({ id: `n-doc-app-${apt.id}`, title: `Upcoming visit: ${pat ? pat.name : 'Patient'} at ${apt.appointmentTime}`, time: apt.appointmentDate, type: 'approved' });
      });
    } else if (currentUser.role === 'patient') {
      data.appointments.filter((a) => a.patientId === currentUser.patientId).forEach((apt) => {
        const doc = data.doctors.find((d) => d.id === apt.doctorId);
        const docName = doc ? doc.name : 'Doctor';
        if (apt.status === 'approved') list.push({ id: `n-pat-app-${apt.id}`, title: `Confirmed with ${docName} on ${apt.appointmentDate} at ${apt.appointmentTime}`, time: 'Confirmed', type: 'approved' });
        else if (apt.status === 'pending') list.push({ id: `n-pat-pend-${apt.id}`, title: `Request sent to ${docName}`, time: 'Awaiting approval', type: 'pending' });
      });
    }
    return list.slice(0, 8);
  }, [currentUser, data.activities, data.appointments, data.patients, data.doctors, data.messages]);

  const unreadCount = notifications.filter((n) => !readNotifIds.includes(n.id)).length;

  const stats = useMemo(() => ({
    totalPatients: data.patients.length,
    totalDoctors: data.doctors.length,
    activeDoctors: data.doctors.filter((d) => d.active).length,
    total: data.appointments.length,
    pending: data.appointments.filter((a) => a.status === 'pending').length,
    completed: data.appointments.filter((a) => a.status === 'completed').length,
    cancelled: data.appointments.filter((a) => ['cancelled', 'rejected'].includes(a.status)).length,
    myPending: roleAppointments.filter((a) => a.status === 'pending').length,
    myCompleted: roleAppointments.filter((a) => a.status === 'completed').length,
    myToday: roleAppointments.filter((a) => a.appointmentDate === TODAY_ISO).length,
  }), [data, roleAppointments]);

  const filteredDoctors = useMemo(() => {
    const q = (doctorSearch || globalSearch).toLowerCase();
    return data.doctors.filter((d) => {
      if (currentUser && currentUser.role === 'patient' && !d.active) return false;
      const okDept = deptFilter === 'All' || d.department === deptFilter;
      const okQ = !q || d.name.toLowerCase().includes(q) || d.department.toLowerCase().includes(q) || d.specialization.toLowerCase().includes(q);
      return okDept && okQ;
    });
  }, [data.doctors, currentUser, deptFilter, doctorSearch, globalSearch]);

  const filteredPatients = useMemo(() => {
    const q = (patientSearch || globalSearch).toLowerCase();
    return data.patients.filter((p) => !q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q));
  }, [data.patients, patientSearch, globalSearch]);

  const filteredAppointments = useMemo(() => roleAppointments.filter((a) => (appointmentFilter === 'all' ? true : a.status === appointmentFilter)), [roleAppointments, appointmentFilter]);

  const saveDoctor = (payload) => {
    if (doctorModal && doctorModal.mode === 'edit' && doctorModal.doctor) {
      setData((prev) => ({
        ...prev,
        doctors: prev.doctors.map((d) => (d.id === doctorModal.doctor.id ? { ...d, ...payload } : d)),
      }));
      showToast(`Updated ${payload.name}.`);
    } else {
      const { password, ...docFields } = payload;
      const doctorId = generateId('d');
      const tone = AVATAR_TONES[data.doctors.length % AVATAR_TONES.length];
      const newDoc = { id: doctorId, active: true, rating: 4.8, tone, photo: docFields.photo || null, ...docFields };
      const newUser = { id: generateId('u'), name: newDoc.name, email: newDoc.email, password, role: 'doctor', doctorId, phone: newDoc.phone, tone };
      setData((prev) => ({ ...prev, doctors: [newDoc, ...prev.doctors], users: [...prev.users, newUser] }));
      addActivity(`Doctor added: ${newDoc.name}`, 'approved');
      showToast(`Added ${newDoc.name} to MediCare.`);
    }
    setDoctorModal(null);
  };

  const toggleDoctorStatus = (id) => {
    setData((prev) => ({ ...prev, doctors: prev.doctors.map((d) => (d.id === id ? { ...d, active: !d.active } : d)) }));
    showToast('Doctor status updated.');
  };

  const deleteDoctor = (id) => {
    setData((prev) => ({ ...prev, doctors: prev.doctors.filter((d) => d.id !== id) }));
    showToast('Doctor removed.');
  };

  const bookAppointment = (apt) => {
    const doc = getDoctor(apt.doctorId);
    setData((prev) => ({ ...prev, appointments: [{ id: generateId('apt'), ...apt, status: 'pending' }, ...prev.appointments] }));
    addActivity(`New appointment booked with ${doc ? doc.name : 'Doctor'}`, 'appointment');
    setBookingModal(null);
    showToast('Appointment booked successfully!');
  };

  const updateAppointmentStatus = (aptId, status) => {
    setData((prev) => ({ ...prev, appointments: prev.appointments.map((a) => (a.id === aptId ? { ...a, status } : a)) }));
    addActivity(`Appointment marked as ${status}`, status === 'approved' ? 'approved' : 'info');
    showToast(`Appointment marked as ${status}.`);
  };

  const saveConsultation = (apt, fields) => {
    const newCon = { id: generateId('con'), appointmentId: apt.id, doctorId: apt.doctorId, patientId: apt.patientId, ...fields };
    setData((prev) => ({
      ...prev,
      consultations: [...prev.consultations.filter((c) => c.appointmentId !== apt.id), newCon],
      appointments: prev.appointments.map((a) => (a.id === apt.id ? { ...a, status: 'completed' } : a)),
    }));
    addActivity('Consultation notes & diagnosis saved', 'consultation');
    setConsultationModal(null);
    showToast('Consultation saved & appointment completed.');
  };

  // --- PATIENT PROFILE UPDATE (WITH PHOTO & AUTO-HEAL) ---
  const updateOwnProfile = (fields) => {
    const pid = currentUser.patientId || generateId('p');
    setData((prev) => {
      const exists = prev.patients.some((p) => p.id === pid);
      const nextPatients = exists
        ? prev.patients.map((p) => (p.id === pid ? { ...p, ...fields, age: calcAge(fields.dob || p.dob) } : p))
        : [{ id: pid, email: currentUser.email, tone: currentUser.tone, ...fields, age: calcAge(fields.dob) }, ...prev.patients];
      return {
        ...prev,
        patients: nextPatients,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, patientId: pid, name: fields.name, phone: fields.phone } : u)),
      };
    });
    setCurrentUser((prev) => ({ ...prev, patientId: pid, name: fields.name, phone: fields.phone }));
    showToast('Patient profile & photo updated!');
  };

  // --- DOCTOR PROFILE UPDATE (WITH PHOTO & AUTO-HEAL) ---
  const updateOwnDoctorProfile = (fields) => {
    const did = currentUser.doctorId || generateId('d');
    setData((prev) => {
      const exists = prev.doctors.some((d) => d.id === did);
      const nextDoctors = exists
        ? prev.doctors.map((d) => (d.id === did ? { ...d, ...fields, fee: Number(fields.fee) } : d))
        : [{ id: did, email: currentUser.email, department: DEPARTMENTS[0], rating: 4.8, availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], active: true, tone: currentUser.tone, ...fields, fee: Number(fields.fee) }, ...prev.doctors];
      return {
        ...prev,
        doctors: nextDoctors,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, doctorId: did, name: fields.name, phone: fields.phone } : u)),
      };
    });
    setCurrentUser((prev) => ({ ...prev, doctorId: did, name: fields.name, phone: fields.phone }));
    showToast('Doctor profile & photo updated!');
  };

  // ==========================================================================
  // 1. LANDING PAGE
  // ==========================================================================

  if (!currentUser && publicView === 'landing') {
    return (
      <div className={`min-h-screen flex flex-col font-sans transition-colors ${darkMode ? 'bg-slate-950 text-white' : 'bg-white text-[#0F172A]'}`}>
        <header className={`sticky top-0 z-30 border-b backdrop-blur-md ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200/80'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
            <MediCareLogo dark={darkMode} />
            <nav className="hidden md:flex items-center gap-7 text-xs font-semibold">
              <a href="#home" className="text-[#1D56C9] border-b-2 border-[#1D56C9] pb-1 inline-flex items-center gap-1"><Home className="w-3.5 h-3.5" /> Home</a>
              <a href="#about" className={darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#1D56C9]'}>About</a>
              <a href="#features" className={darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#1D56C9]'}>Features</a>
              <a href="#services" className={darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#1D56C9]'}>Services</a>
              <a href="#contact" className={darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#1D56C9]'}>Contact</a>
            </nav>
            <div className="flex items-center gap-2.5">
              <button type="button" onClick={() => setDarkMode((d) => !d)} className={`p-2 rounded-full ${darkMode ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-600'}`}>
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button type="button" onClick={() => openRolePortal('patient', 'login')} className="px-4 py-2 rounded-full bg-[#1D56C9] hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
                <LogIn className="w-3.5 h-3.5" /> Login
              </button>
            </div>
          </div>
        </header>

        <section id="home" className={`relative overflow-hidden ${darkMode ? 'bg-slate-900' : 'bg-[#EEF5FF]'}`}>
          {!bgImgError && <img src={HERO_CLINIC_BG} alt="" onError={() => setBgImgError(true)} className="absolute inset-0 w-full h-full object-cover object-center blur-[2px] opacity-40 pointer-events-none" />}
          <div className={`absolute inset-0 pointer-events-none ${darkMode ? 'bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/55' : 'bg-gradient-to-r from-white/95 via-[#EEF5FF]/90 to-[#DCEBFF]/50'}`} />
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 pt-10 lg:pt-12 pb-10 lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5 lg:pb-12">
                <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold ${darkMode ? 'bg-blue-500/20 text-sky-300 border border-blue-400/30' : 'bg-[#DBEAFE] text-[#1D56C9]'}`}>
                  <Shield className="w-3.5 h-3.5" /> Trusted Healthcare Solution
                </div>
                <div>
                  <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-none">
                    <span className={darkMode ? 'text-white' : 'text-[#0F172A]'}>Medi</span><span className="text-[#1D56C9]">Care</span>
                  </h1>
                  <h2 className={`text-xl sm:text-2xl font-bold mt-2.5 ${darkMode ? 'text-slate-100' : 'text-[#0F172A]'}`}>Mini Clinic Management System</h2>
                </div>
                <p className={`text-sm sm:text-base max-w-md leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Book appointments, manage doctors, and take care of your health — all in one place!
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a href="#access" className="px-6 py-3 rounded-full bg-[#1D56C9] hover:bg-blue-700 text-white text-sm font-semibold shadow-md inline-flex items-center gap-2">Get Started <ArrowRight className="w-4 h-4" /></a>
                  <button type="button" onClick={() => setDemoOpen(true)} className={`px-5 py-3 rounded-full border text-sm font-semibold inline-flex items-center gap-2 ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-blue-200 text-[#0F172A]'}`}>
                    <Play className="w-3.5 h-3.5 text-[#1D56C9] fill-[#1D56C9]" /> Watch Demo
                  </button>
                </div>
              </div>
              <div className="lg:col-span-3 flex flex-col gap-3.5 lg:pb-10">
                {[{ icon: Calendar, text: 'Book\nAppointment' }, { icon: User, text: 'Find\nDoctors' }, { icon: FileText, text: 'Manage\nRecords' }].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className={`rounded-2xl p-3.5 shadow-lg border flex items-center gap-3.5 backdrop-blur-md ${darkMode ? 'bg-slate-900/70 border-white/15 text-white' : 'bg-white/75 border-white/90 text-[#0F172A]'}`}>
                      <div className="w-11 h-11 rounded-xl bg-[#EBF3FF] text-[#1D56C9] flex items-center justify-center shrink-0"><Icon className="w-5 h-5" /></div>
                      <div className="text-xs font-bold leading-snug whitespace-pre-line">{item.text}</div>
                    </div>
                  );
                })}
              </div>
              <div className="lg:col-span-4 flex items-end justify-center lg:justify-end lg:pb-8">
                <DoctorShowcaseSlider doctors={data.doctors} onSelectDoctor={() => openRolePortal('patient', 'login')} />
              </div>
            </div>
          </div>
        </section>

        <section id="access" className="max-w-7xl mx-auto px-4 sm:px-8 py-12 w-full">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Choose Your Access</h2>
            <p className={`text-sm mt-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Select your role to continue</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#E6F0FF] to-[#D8E7FF] border border-blue-200/70 shadow-sm flex flex-col justify-between text-[#0F172A]">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-white/85 flex items-center justify-center shrink-0"><Shield className="w-8 h-8 text-[#1D56C9]" /></div>
                <div><h3 className="text-xl font-extrabold text-[#1E3A8A]">Admin</h3><p className="text-xs text-slate-600 mt-1">Manage doctors, patients and appointments</p></div>
              </div>
              <div className="flex justify-end mt-5"><button type="button" onClick={() => openRolePortal('admin')} className="px-5 py-2.5 rounded-full bg-[#0F2C6B] text-white text-xs font-semibold inline-flex items-center gap-1.5">Go to Admin Portal <ArrowRight className="w-3.5 h-3.5" /></button></div>
            </div>
            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#E6F9F2] to-[#D1F5E8] border border-emerald-200/70 shadow-sm flex flex-col justify-between text-[#0F172A]">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-white/85 flex items-center justify-center shrink-0"><Stethoscope className="w-8 h-8 text-[#047857]" /></div>
                <div><h3 className="text-xl font-extrabold text-[#065F46]">Doctor</h3><p className="text-xs text-slate-600 mt-1">View appointments, upload photo &amp; update consultation</p></div>
              </div>
              <div className="flex justify-end mt-5"><button type="button" onClick={() => openRolePortal('doctor')} className="px-5 py-2.5 rounded-full bg-[#047857] text-white text-xs font-semibold inline-flex items-center gap-1.5">Go to Doctor Portal <ArrowRight className="w-3.5 h-3.5" /></button></div>
            </div>
            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#EFEAFF] to-[#E2DAFF] border border-violet-200/70 shadow-sm flex flex-col justify-between text-[#0F172A]">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-white/85 flex items-center justify-center shrink-0"><Users className="w-8 h-8 text-[#3730A3]" /></div>
                <div><h3 className="text-xl font-extrabold text-[#312E81]">Patient</h3><p className="text-xs text-slate-600 mt-1">Book appointments, upload photo &amp; view records</p></div>
              </div>
              <div className="flex justify-end mt-5"><button type="button" onClick={() => openRolePortal('patient')} className="px-5 py-2.5 rounded-full bg-[#312E81] text-white text-xs font-semibold inline-flex items-center gap-1.5">Go to Patient Portal <ArrowRight className="w-3.5 h-3.5" /></button></div>
            </div>
          </div>
        </section>

        <section id="about" className={`py-14 border-t ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#F8FAFC] border-slate-200/80'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#1D56C9] text-xs font-bold"><Info className="w-3.5 h-3.5" /> About MediCare</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Modern Healthcare Built for <span className="text-[#1D56C9]">Speed, Trust &amp; Care</span></h2>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>MediCare is a smart Mini Clinic Management System designed to eliminate long waiting queues, paper-slip confusion, and disconnected records.</p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { label: 'Active Specialists', value: `${data.doctors.filter((d) => d.active).length}+`, icon: Stethoscope, bg: 'bg-blue-50 text-[#1D56C9]' },
                { label: 'Departments', value: '6', icon: Building, bg: 'bg-emerald-50 text-[#047857]' },
                { label: 'Registered Patients', value: `${data.patients.length * 120}+`, icon: Users, bg: 'bg-violet-50 text-[#4338CA]' },
                { label: 'AI Support', value: '24/7', icon: Sparkles, bg: 'bg-amber-50 text-amber-600' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className={`rounded-2xl p-5 border shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.bg}`}><Icon className="w-5 h-5" /></div>
                    <div className="text-2xl font-extrabold">{stat.value}</div>
                    <div className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-8 py-14 w-full">
          <div className="text-center mb-10"><h2 className="text-2xl sm:text-3xl font-extrabold">Everything Your Clinic Needs</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Conflict-Free Booking', desc: 'Duplicate-slot protection blocks double bookings automatically.', icon: Calendar, tone: 'bg-blue-50 text-[#1D56C9]' },
              { title: 'Custom Profile Photos', desc: 'Doctors and patients can upload and update their own profile photo directly.', icon: Camera, tone: 'bg-emerald-50 text-[#047857]' },
              { title: 'Digital Consultations', desc: 'Doctors add clinical diagnosis notes and demo prescriptions digitally.', icon: FileText, tone: 'bg-violet-50 text-[#4338CA]' },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className={`rounded-2xl p-6 border shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${feat.tone}`}><Icon className="w-5 h-5" /></div>
                  <h3 className="text-base font-bold mb-1.5">{feat.title}</h3>
                  <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="services" className={`py-14 border-t ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#EEF5FF]/60 border-slate-200/80'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-10"><h2 className="text-2xl sm:text-3xl font-extrabold">Specialized Medical Departments</h2></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DEPARTMENTS.map((dept) => (
                <div key={dept} className={`rounded-2xl p-5 border shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <h3 className="text-base font-extrabold text-[#1D56C9] mb-1.5">{dept}</h3>
                  <button type="button" onClick={() => openRolePortal('patient', 'login')} className="text-xs font-bold text-[#1D56C9] hover:underline inline-flex items-center gap-1">Book {dept} <ArrowRight className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-8 py-14 w-full">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const newMsg = { id: generateId('msg'), name: contactForm.name.trim(), email: contactForm.email.trim(), message: contactForm.message.trim(), time: 'Just now', read: false };
              setData((prev) => ({ ...prev, messages: [newMsg, ...(prev.messages || [])] }));
              addActivity(`New contact message from ${newMsg.name}`, 'message');
              showToast('Thank you! Your message has been sent to MediCare Admin.');
              setContactForm({ name: '', email: '', message: '' });
            }}
            className={`max-w-2xl mx-auto rounded-2xl p-6 border shadow-sm space-y-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
          >
            <h3 className="text-lg font-bold">Contact MediCare Clinic</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Your Full Name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#1D56C9]" />
              <input type="email" required placeholder="Your Email Address" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#1D56C9]" />
            </div>
            <textarea rows={3} required placeholder="How can we help you?" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none resize-none focus:border-[#1D56C9]" />
            <button type="submit" className="px-6 py-2.5 rounded-full bg-[#1D56C9] hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"><Send className="w-3.5 h-3.5" /> Send Message</button>
          </form>
        </section>

        <footer className="mt-auto bg-[#0B2240] text-white py-6 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
            <MediCareLogo dark />
            <p className="text-[11px] text-slate-400">© 2026 MediCare Clinic. Health. Care. Always.</p>
          </div>
        </footer>

        {demoOpen && (
          <Modal title="MediCare – Official Demo Video" subtitle="Animated storyline walkthrough with voiceover" onClose={() => setDemoOpen(false)} maxWidth="max-w-4xl">
            <div className="w-full h-[500px] rounded-2xl overflow-hidden bg-[#040c18] border border-slate-200">
              <iframe title="MediCare Demo Video" srcDoc={DEMO_VIDEO_HTML} className="w-full h-full border-0" allow="autoplay" />
            </div>
          </Modal>
        )}

        <MedCareAssistant open={chatOpen} setOpen={setChatOpen} currentUser={null} doctors={data.doctors} patients={data.patients} appointments={data.appointments} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    );
  }

  // ==========================================================================
  // 2. AUTHENTICATION VIEW (EMAIL OTP ONLY VIA EMAILJS)
  // ==========================================================================

  if (!currentUser && publicView === 'auth') {
    const theme =
      loginRoleTab === 'admin'
        ? { bg: 'from-[#0B2240] via-[#133B6B] to-[#1D56C9]', accent: 'bg-[#1D56C9] hover:bg-blue-700', label: 'Admin Portal', desc: 'Manage doctors, patients, schedules & clinic analytics' }
        : loginRoleTab === 'doctor'
        ? { bg: 'from-[#064E3B] via-[#047857] to-[#0D9488]', accent: 'bg-[#047857] hover:bg-[#065F46]', label: 'Doctor Portal', desc: 'View appointments, upload profile photo & save consultations' }
        : { bg: 'from-[#312E81] via-[#4338CA] to-[#7C3AED]', accent: 'bg-[#312E81] hover:bg-[#1E1B4B]', label: 'Patient Portal', desc: 'Book conflict-free appointments & manage your profile photo' };

    return (
      <div className={`min-h-screen bg-gradient-to-br ${theme.bg} flex items-center justify-center p-4 font-sans`}>
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className={`md:col-span-5 bg-gradient-to-br ${theme.bg} text-white p-8 flex flex-col justify-between`}>
            <div>
              <button type="button" onClick={() => setPublicView('landing')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white mb-6"><ChevronLeft className="w-4 h-4" /> Back to Home</button>
              <MediCareLogo dark />
              <h2 className="text-2xl font-extrabold mt-6">{theme.label}</h2>
              <p className="text-xs text-white/80 mt-2 leading-relaxed">{theme.desc}</p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/15 text-[11px] text-white/75 flex items-center gap-2">
              <Shield className="w-4 h-4 shrink-0" />
              <span>Protected with strong password checks &amp; 5-attempt lockout</span>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center text-[#0F172A]">
            <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl mb-5">
              {['admin', 'doctor', 'patient'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { setLoginRoleTab(r); setLoginError(''); setForgotMode(false); }}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all ${loginRoleTab === r ? 'bg-white shadow-sm text-[#0F172A]' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {r}
                </button>
              ))}
            </div>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /><span>{loginError}</span>
              </div>
            )}

            {forgotMode && loginRoleTab !== 'admin' ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Reset {loginRoleTab === 'doctor' ? 'Doctor' : 'Patient'} Password
                  </h3>
                  <button
                    type="button"
                    onClick={() => { setForgotMode(false); setLoginError(''); }}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Back to Login
                  </button>
                </div>

                {resetStep === 'identify' && (
                  <form onSubmit={handleSendResetOtp} className="space-y-3">
                    <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#1D56C9]" />
                      <span>OTP verification via Email only</span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Registered Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={resetInput}
                        onChange={(e) => setResetInput(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1D56C9]"
                      />
                    </div>

                    <button type="submit" className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm ${theme.accent}`}>
                      Send 6-Digit Email OTP
                    </button>
                  </form>
                )}

                {resetStep === 'verify' && (
                  <form onSubmit={handleVerifyResetOtp} className="space-y-3">
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#1D56C9] font-medium">
                      We have sent a 6-digit OTP to your registered <strong>email address</strong>.
                      Please check your inbox (and spam folder) and enter it below.
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Enter 6-Digit OTP</label>
                      <input
                        type="text"
                        maxLength={6}
                        required
                        value={enteredOtp}
                        onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter OTP"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tracking-widest font-bold text-center outline-none focus:border-[#1D56C9]"
                      />
                    </div>
                    <button type="submit" className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm ${theme.accent}`}>
                      Verify OTP
                    </button>
                    <button
                      type="button"
                      onClick={() => setResetStep('identify')}
                      className="w-full text-xs font-semibold text-slate-500 hover:underline"
                    >
                      Change Email Address
                    </button>
                  </form>
                )}

                {resetStep === 'newpwd' && (
                  <form onSubmit={handleCompletePasswordReset} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">New Strong Password</label>
                      <input
                        type="password"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="8+ chars, A-z, 0-9, symbol"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1D56C9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1D56C9]"
                      />
                    </div>
                    <button type="submit" className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm ${theme.accent}`}>
                      Update Password
                    </button>
                  </form>
                )}
              </div>
            ) : loginRoleTab === 'patient' && patientAuthMode === 'register' ? (
              <form onSubmit={handlePatientRegister} className="space-y-3">
                <input required placeholder="Full Name" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                <input type="email" required placeholder="Email Address" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                <input type="password" required placeholder="Unique Strong Password (8+ chars, A-z, 0-9, symbol)" value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Phone Number" value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                  <input type="date" required value={regForm.dob} onChange={(e) => setRegForm({ ...regForm, dob: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <select value={regForm.gender} onChange={(e) => setRegForm({ ...regForm, gender: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"><option>Male</option><option>Female</option><option>Other</option></select>
                  <select value={regForm.bloodGroup} onChange={(e) => setRegForm({ ...regForm, bloodGroup: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"><option>O+</option><option>A+</option><option>B+</option><option>AB+</option><option>O-</option></select>
                </div>
                <button type="submit" className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm ${theme.accent}`}>Create Patient Account</button>
                <button type="button" onClick={() => setPatientAuthMode('login')} className="w-full text-xs font-semibold text-[#4338CA] hover:underline pt-1">Already registered? Sign In</button>
              </form>
            ) : loginRoleTab === 'doctor' && doctorAuthMode === 'register' ? (
              <form onSubmit={handleDoctorRegister} className="space-y-3">
                <input required placeholder="Dr. Full Name" value={docRegForm.name} onChange={(e) => setDocRegForm({ ...docRegForm, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                <input type="email" required placeholder="Work Email Address" value={docRegForm.email} onChange={(e) => setDocRegForm({ ...docRegForm, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                <input type="password" required placeholder="Unique Strong Password (8+ chars, A-z, 0-9, symbol)" value={docRegForm.password} onChange={(e) => setDocRegForm({ ...docRegForm, password: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Phone Number" value={docRegForm.phone} onChange={(e) => setDocRegForm({ ...docRegForm, phone: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                  <select value={docRegForm.department} onChange={(e) => setDocRegForm({ ...docRegForm, department: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Specialization" value={docRegForm.specialization} onChange={(e) => setDocRegForm({ ...docRegForm, specialization: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                  <input type="number" min="100" required placeholder="Fee (₹)" value={docRegForm.fee} onChange={(e) => setDocRegForm({ ...docRegForm, fee: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                </div>
                <button type="submit" className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm ${theme.accent}`}>Create Doctor Account</button>
                <button type="button" onClick={() => setDoctorAuthMode('login')} className="w-full text-xs font-semibold text-[#047857] hover:underline pt-1">Already registered? Sign In</button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
                  <input type="email" required value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} placeholder="you@example.com" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} required value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="Enter your password" className="w-full px-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
                    <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                  </div>
                </div>
                {loginRoleTab !== 'admin' && (
                  <div className="flex justify-end -mt-2">
                    <button
                      type="button"
                      onClick={openForgotPassword}
                      className="text-xs font-semibold text-[#1D56C9] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}
                <button type="submit" disabled={lockRemaining > 0} className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm ${lockRemaining > 0 ? 'bg-slate-400 cursor-not-allowed' : theme.accent}`}>
                  {lockRemaining > 0 ? `Locked (${lockRemaining}s)` : 'Sign In'}
                </button>
                {loginRoleTab === 'doctor' && (
                  <button type="button" onClick={() => { setDoctorAuthMode('register'); setLoginError(''); }} className="w-full py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-[#047857] text-xs font-semibold">Register as New Doctor</button>
                )}
                {loginRoleTab === 'patient' && (
                  <button type="button" onClick={() => { setPatientAuthMode('register'); setLoginError(''); }} className="w-full py-2.5 rounded-xl border border-violet-200 bg-violet-50 text-[#4338CA] text-xs font-semibold">Register as New Patient</button>
                )}
              </form>
            )}
          </div>
        </div>
        <MedCareAssistant open={chatOpen} setOpen={setChatOpen} currentUser={null} doctors={data.doctors} patients={data.patients} appointments={data.appointments} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    );
  }

  // ==========================================================================
  // 3. AUTHENTICATED PORTALS (ADMIN / DOCTOR / PATIENT)
  // ==========================================================================

  const navItems =
    currentUser.role === 'admin'
      ? [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'doctors', label: 'Doctors', icon: Stethoscope },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'messages', label: 'Messages', icon: Mail },
          { id: 'reports', label: 'Reports', icon: BarChart2 },
        ]
      : currentUser.role === 'doctor'
      ? [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'appointments', label: 'My Appointments', icon: Calendar },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'consultations', label: 'Consultations', icon: FileText },
          { id: 'profile', label: 'My Profile', icon: Camera },
        ]
      : [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'doctors', label: 'Find Doctors', icon: Stethoscope },
          { id: 'appointments', label: 'My Appointments', icon: Calendar },
          { id: 'consultations', label: 'Medical History', icon: FileText },
          { id: 'profile', label: 'My Profile', icon: Camera },
        ];

  const safeTab = navItems.some((i) => i.id === activeTab) ? activeTab : 'dashboard';
  const loggedDoctor = currentUser.role === 'doctor' ? getDoctor(currentUser.doctorId) : null;
  const loggedPatient = currentUser.role === 'patient' ? getPatient(currentUser.patientId) : null;
  const currentUserPhoto = loggedDoctor ? loggedDoctor.photo : loggedPatient ? loggedPatient.photo : null;

  return (
    <div className="min-h-screen bg-[#F3F6FB] flex font-sans text-[#0F172A]">
      <aside className="hidden lg:flex w-[248px] bg-[#0B2545] text-white flex-col shrink-0 sticky top-0 h-screen">
        <div className="h-16 px-5 border-b border-white/10 flex items-center"><MediCareLogo dark /></div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${safeTab === item.id ? 'bg-[#1D56C9] text-white shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                <Icon className="w-4 h-4" /><span>{item.label}</span>
              </button>
            );
          })}
          <button type="button" onClick={() => setChatOpen(true)} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-slate-300 hover:bg-white/10 hover:text-white">
            <MessageSquare className="w-4 h-4 text-sky-400" /><span>AI Assistant</span>
          </button>
        </nav>

        <div className="p-3 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2.5 px-2">
            <Avatar name={currentUser.name} photo={currentUserPhoto} tone={currentUser.tone} size="w-9 h-9" />
            <div className="min-w-0">
              <p className="text-xs font-bold truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 capitalize">{currentUser.role}</p>
            </div>
          </div>
          <button type="button" onClick={handleLogout} className="w-full py-2 rounded-xl bg-white/10 hover:bg-rose-600 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-64 bg-[#0B2545] text-white h-full flex flex-col p-4 z-10">
            <div className="flex items-center justify-between mb-6"><MediCareLogo dark /><button type="button" onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5" /></button></div>
            <div className="space-y-1 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.id} type="button" onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium ${safeTab === item.id ? 'bg-[#1D56C9] text-white' : 'text-slate-300'}`}>
                    <Icon className="w-4 h-4" /><span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={handleLogout} className="w-full py-2.5 rounded-xl bg-white/10 text-sm font-semibold flex items-center justify-center gap-2"><LogOut className="w-4 h-4" /> Logout</button>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 flex-1">
            <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-lg bg-slate-100 text-[#0F172A]"><Menu className="w-5 h-5" /></button>
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" value={globalSearch} onChange={(e) => setGlobalSearch(e.target.value)} placeholder="Search doctors, patients, or appointments..." className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:bg-white focus:border-[#1D56C9]" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button type="button" onClick={() => setNotifOpen((prev) => !prev)} className="relative p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700">
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">{unreadCount}</span>}
              </button>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-40">
                    <div className="px-4 py-3 bg-[#0B2240] text-white flex items-center justify-between">
                      <span className="text-xs font-bold">Notifications ({notifications.length})</span>
                      {unreadCount > 0 && <button type="button" onClick={() => setReadNotifIds(notifications.map((n) => n.id))} className="text-[10px] text-sky-300 underline">Mark all read</button>}
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                      {notifications.length === 0 ? <div className="p-5 text-center text-xs text-slate-500">No new notifications.</div> : notifications.map((n) => (
                        <button key={n.id} type="button" onClick={() => { setActiveTab(n.type === 'message' ? 'messages' : 'appointments'); setNotifOpen(false); }} className="w-full text-left px-4 py-3 hover:bg-slate-50">
                          <p className="text-xs text-slate-700">{n.title}</p><p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
            <Avatar name={currentUser.name} photo={currentUserPhoto} tone={currentUser.tone} size="w-9 h-9" />
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold leading-none">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 capitalize mt-0.5">{currentUser.role}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6 pb-24">
          {/* ADMIN DASHBOARD */}
          {safeTab === 'dashboard' && currentUser.role === 'admin' && (
            <>
              <div className="bg-gradient-to-r from-[#0B2545] via-[#133B6B] to-[#1D56C9] rounded-2xl p-6 text-white shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold">Welcome Back, {currentUser.name.split(' ')[0]}!</h1>
                  <p className="text-xs text-blue-100 mt-1">Manage doctors, patients, and appointments efficiently with MediCare.</p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">Wednesday, 23 Dec 2026</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <KpiCard icon={Users} label="Total Patients" value={stats.totalPatients} iconBg="bg-[#1D56C9]" />
                <KpiCard icon={Stethoscope} label="Total Doctors" value={stats.totalDoctors} iconBg="bg-[#047857]" />
                <KpiCard icon={Calendar} label="Total Appointments" value={stats.total} iconBg="bg-[#312E81]" />
                <KpiCard icon={Clock} label="Pending" value={stats.pending} iconBg="bg-[#F59E0B]" />
                <KpiCard icon={CheckCircle} label="Completed" value={stats.completed} iconBg="bg-[#10B981]" />
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"><h3 className="text-sm font-bold mb-3">Clinic Overview</h3><OverviewLineChart /></div>
                <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button type="button" onClick={() => setDoctorModal({ mode: 'add', doctor: null })} className="p-3 rounded-xl bg-blue-50 text-[#1D56C9] font-semibold text-xs flex items-center justify-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Add Doctor</button>
                    <button type="button" onClick={() => setBookingModal({ doctorId: data.doctors[0]?.id || '' })} className="p-3 rounded-xl bg-emerald-50 text-[#047857] font-semibold text-xs flex items-center justify-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Book Visit</button>
                    <button type="button" onClick={() => setActiveTab('patients')} className="p-3 rounded-xl bg-violet-50 text-[#312E81] font-semibold text-xs flex items-center justify-center gap-1.5"><Users className="w-3.5 h-3.5" /> View Patients</button>
                    <button type="button" onClick={() => setActiveTab('reports')} className="p-3 rounded-xl bg-amber-50 text-amber-700 font-semibold text-xs flex items-center justify-center gap-1.5"><BarChart2 className="w-3.5 h-3.5" /> View Reports</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* DOCTOR DASHBOARD */}
          {safeTab === 'dashboard' && currentUser.role === 'doctor' && (
            <>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar name={currentUser.name} photo={loggedDoctor?.photo} tone={currentUser.tone} size="w-16 h-16" textSize="text-lg" />
                  <div>
                    <h1 className="text-xl font-extrabold text-[#0F172A]">Welcome, {currentUser.name}</h1>
                    <p className="text-xs text-slate-500 mt-0.5">Manage appointments, consultations &amp; update your profile photo.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setActiveTab('profile')} className="px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-[#047857] text-xs font-semibold flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5" /> Upload / Edit Photo
                  </button>
                  <button type="button" onClick={() => setActiveTab('appointments')} className="px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-semibold">Open My Appointments</button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <KpiCard icon={Calendar} label="Today's Appointments" value={stats.myToday} iconBg="bg-[#1D56C9]" />
                <KpiCard icon={Clock} label="Pending Approval" value={stats.myPending} iconBg="bg-[#F59E0B]" />
                <KpiCard icon={CheckCircle} label="Completed" value={stats.myCompleted} iconBg="bg-[#10B981]" />
              </div>
            </>
          )}

          {/* PATIENT DASHBOARD */}
          {safeTab === 'dashboard' && currentUser.role === 'patient' && (
            <>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar name={currentUser.name} photo={loggedPatient?.photo} tone={currentUser.tone} size="w-16 h-16" textSize="text-lg" />
                  <div>
                    <h1 className="text-xl font-extrabold text-[#0F172A]">Hello, {currentUser.name}</h1>
                    <p className="text-xs text-slate-500 mt-0.5">Book appointments with specialists and upload your profile photo.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setActiveTab('profile')} className="px-4 py-2 rounded-xl border border-violet-200 bg-violet-50 text-[#4338CA] text-xs font-semibold flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5" /> Upload Photo
                  </button>
                  <button type="button" onClick={() => setBookingModal({ doctorId: data.doctors[0]?.id || '' })} className="px-5 py-2 rounded-xl bg-[#1D56C9] text-white text-xs font-semibold flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Book Appointment
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <KpiCard icon={Calendar} label="My Appointments" value={roleAppointments.length} iconBg="bg-[#1D56C9]" />
                <KpiCard icon={Clock} label="Pending" value={stats.myPending} iconBg="bg-[#F59E0B]" />
                <KpiCard icon={FileText} label="Completed Visits" value={stats.myCompleted} iconBg="bg-[#10B981]" />
              </div>
            </>
          )}

          {/* DOCTORS MODULE */}
          {safeTab === 'doctors' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <input value={doctorSearch} onChange={(e) => setDoctorSearch(e.target.value)} placeholder="Search doctors..." className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm outline-none focus:border-[#1D56C9]" />
                  <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm outline-none">
                    <option value="All">All Departments</option>
                    {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                {currentUser.role === 'admin' && (
                  <button type="button" onClick={() => setDoctorModal({ mode: 'add', doctor: null })} className="px-4 py-2 rounded-xl bg-[#1D56C9] text-white text-xs font-semibold flex items-center gap-1.5"><Plus className="w-4 h-4" /> Add Doctor</button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredDoctors.map((doc) => (
                  <div key={doc.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <Avatar name={doc.name} photo={doc.photo} tone={doc.tone} size="w-12 h-12" />
                        <div>
                          <p className="text-sm font-bold text-[#0F172A]">{doc.name}</p>
                          <p className="text-xs text-[#047857] font-semibold">{doc.department}</p>
                          <p className="text-[11px] text-slate-500">₹{doc.fee} · {doc.timeRange}</p>
                        </div>
                      </div>
                      <StatusBadge status={doc.active ? 'active' : 'inactive'} />
                    </div>
                    <p className="text-[11px] text-slate-500">{doc.specialization} · {doc.availability.join(', ')}</p>
                    <div className="flex gap-2 pt-1">
                      {currentUser.role === 'admin' ? (
                        <>
                          <button type="button" onClick={() => setDoctorModal({ mode: 'edit', doctor: doc })} className="flex-1 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center justify-center gap-1"><Edit className="w-3.5 h-3.5" /> Edit / Photo</button>
                          <button type="button" onClick={() => toggleDoctorStatus(doc.id)} className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold">{doc.active ? 'Deactivate' : 'Activate'}</button>
                          <button type="button" onClick={() => deleteDoctor(doc.id)} className="p-1.5 rounded-xl bg-rose-50 text-rose-600"><Trash2 className="w-4 h-4" /></button>
                        </>
                      ) : (
                        <button type="button" onClick={() => setBookingModal({ doctorId: doc.id })} className="w-full py-2 rounded-xl bg-[#1D56C9] hover:bg-blue-700 text-white text-xs font-semibold">Book Appointment</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PATIENTS MODULE */}
          {safeTab === 'patients' && (
            <div className="space-y-4">
              <input value={patientSearch} onChange={(e) => setPatientSearch(e.target.value)} placeholder="Search patients by name or email..." className="w-full sm:w-80 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm outline-none focus:border-[#1D56C9]" />
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr><th className="py-3 px-4">Patient</th><th className="py-3 px-4">Contact</th><th className="py-3 px-4">Age / Gender</th><th className="py-3 px-4">Blood Group</th><th className="py-3 px-4 text-right">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPatients.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={p.name} photo={p.photo} tone={p.tone} size="w-8 h-8" textSize="text-[10px]" />
                            <span className="font-bold">{p.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">{p.phone}</td>
                        <td className="py-3 px-4">{p.age} yrs · {p.gender}</td>
                        <td className="py-3 px-4">{p.bloodGroup}</td>
                        <td className="py-3 px-4 text-right"><button type="button" onClick={() => setPatientDetailModal(p)} className="px-3 py-1 rounded-lg bg-blue-50 text-[#1D56C9] font-semibold">View Profile</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* APPOINTMENTS MODULE */}
          {safeTab === 'appointments' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {['all', 'pending', 'approved', 'completed', 'cancelled', 'rejected'].map((st) => (
                    <button key={st} type="button" onClick={() => setAppointmentFilter(st)} className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize border ${appointmentFilter === st ? 'bg-[#0B2240] text-white border-[#0B2240]' : 'bg-white text-slate-600 border-slate-200'}`}>{st}</button>
                  ))}
                </div>
                {currentUser.role !== 'doctor' && (
                  <button type="button" onClick={() => setBookingModal({ doctorId: data.doctors[0]?.id || '' })} className="px-4 py-2 rounded-xl bg-[#1D56C9] text-white text-xs font-semibold flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Book Appointment</button>
                )}
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr><th className="py-3 px-4">Patient</th><th className="py-3 px-4">Doctor</th><th className="py-3 px-4">Date &amp; Time</th><th className="py-3 px-4">Status</th><th className="py-3 px-4 text-right">Actions</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((apt) => {
                      const doc = getDoctor(apt.doctorId);
                      const pat = getPatient(apt.patientId);
                      const con = getConsultation(apt.id);
                      return (
                        <tr key={apt.id}>
                          <td className="py-3 px-4 font-bold">{pat ? pat.name : 'Patient'}</td>
                          <td className="py-3 px-4">{doc ? doc.name : 'Doctor'}</td>
                          <td className="py-3 px-4">{apt.appointmentDate}, {apt.appointmentTime}</td>
                          <td className="py-3 px-4"><StatusBadge status={apt.status} /></td>
                          <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                            {currentUser.role === 'doctor' && apt.status === 'pending' && (
                              <>
                                <button type="button" onClick={() => updateAppointmentStatus(apt.id, 'approved')} className="px-2.5 py-1 rounded-lg bg-[#10B981] text-white font-semibold">Approve</button>
                                <button type="button" onClick={() => updateAppointmentStatus(apt.id, 'rejected')} className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 font-semibold">Reject</button>
                              </>
                            )}
                            {currentUser.role === 'doctor' && apt.status === 'approved' && (
                              <button type="button" onClick={() => setConsultationModal({ appointment: apt, readOnly: false })} className="px-2.5 py-1 rounded-lg bg-[#1D56C9] text-white font-semibold">Add Consultation</button>
                            )}
                            {currentUser.role === 'patient' && (apt.status === 'pending' || apt.status === 'approved') && (
                              <button type="button" onClick={() => updateAppointmentStatus(apt.id, 'cancelled')} className="px-2.5 py-1 rounded-lg border border-slate-200 font-semibold">Cancel</button>
                            )}
                            {con && <button type="button" onClick={() => setConsultationModal({ appointment: apt, readOnly: true })} className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1D56C9] font-semibold">View</button>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CONSULTATIONS MODULE */}
          {safeTab === 'consultations' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.consultations.filter((c) => (currentUser.role === 'patient' ? c.patientId === currentUser.patientId : currentUser.role === 'doctor' ? c.doctorId === currentUser.doctorId : true)).map((con) => {
                const d = getDoctor(con.doctorId);
                const p = getPatient(con.patientId);
                return (
                  <div key={con.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2 text-xs">
                    <p className="font-bold text-sm">{d ? d.name : 'Doctor'} → {p ? p.name : 'Patient'}</p>
                    <p><strong>Diagnosis:</strong> {con.diagnosis}</p>
                    <p className="text-slate-600">{con.notes}</p>
                    <pre className="p-3 rounded-xl bg-slate-50 border border-slate-200 whitespace-pre-wrap font-mono">{con.prescription}</pre>
                  </div>
                );
              })}
            </div>
          )}

          {/* REPORTS MODULE */}
          {safeTab === 'reports' && currentUser.role === 'admin' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"><h3 className="text-base font-bold mb-4">Appointment Status Distribution</h3><StatusDonutChart completed={stats.completed} pending={stats.pending} cancelled={stats.cancelled} /></div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"><h3 className="text-base font-bold mb-4">Clinic Overview Trends</h3><OverviewLineChart /></div>
            </div>
          )}

          {/* ADMIN MESSAGES INBOX */}
          {safeTab === 'messages' && currentUser.role === 'admin' && (
            <div className="space-y-3">
              {(data.messages || []).length === 0 ? <div className="bg-white rounded-2xl border p-8 text-center text-xs text-slate-500">No contact messages yet.</div> : (data.messages || []).map((msg) => (
                <div key={msg.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex justify-between items-start gap-4">
                  <div><span className="text-sm font-bold">{msg.name}</span> <span className="text-xs text-slate-500">&lt;{msg.email}&gt;</span><p className="text-xs text-slate-700 mt-1">{msg.message}</p><p className="text-[10px] text-slate-400 mt-1">{msg.time}</p></div>
                  <button type="button" onClick={() => setData((prev) => ({ ...prev, messages: prev.messages.filter((m) => m.id !== msg.id) }))} className="p-2 rounded-xl bg-rose-50 text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}

          {/* DOCTOR PROFILE & PHOTO UPLOAD */}
          {safeTab === 'profile' && currentUser.role === 'doctor' && (
            <DoctorProfileEditor doctor={loggedDoctor} currentUser={currentUser} onSave={updateOwnDoctorProfile} showToast={showToast} />
          )}

          {/* PATIENT PROFILE & PHOTO UPLOAD */}
          {safeTab === 'profile' && currentUser.role === 'patient' && (
            <PatientProfileEditor patient={loggedPatient} currentUser={currentUser} onSave={updateOwnProfile} showToast={showToast} />
          )}
        </main>
      </div>

      {/* MODALS */}
      {doctorModal && <DoctorFormModal mode={doctorModal.mode} doctor={doctorModal.doctor} onClose={() => setDoctorModal(null)} onSave={saveDoctor} showToast={showToast} />}
      {bookingModal && <BookAppointmentModal currentUser={currentUser} doctors={data.doctors.filter((d) => d.active)} patients={data.patients} existingAppointments={data.appointments} preselectedDoctorId={bookingModal.doctorId} onClose={() => setBookingModal(null)} onBook={bookAppointment} />}
      {patientDetailModal && (
        <Modal title={patientDetailModal.name} subtitle={`${patientDetailModal.age} yrs · ${patientDetailModal.gender} · ${patientDetailModal.bloodGroup}`} onClose={() => setPatientDetailModal(null)}>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-slate-600">
            <Avatar name={patientDetailModal.name} photo={patientDetailModal.photo} tone={patientDetailModal.tone} size="w-16 h-16" textSize="text-base" />
            <div className="space-y-1.5">
              <p><strong>Email:</strong> {patientDetailModal.email}</p>
              <p><strong>Phone:</strong> {patientDetailModal.phone}</p>
              <p><strong>Address:</strong> {patientDetailModal.address}</p>
            </div>
          </div>
        </Modal>
      )}
      {consultationModal && <ConsultationModal appointment={consultationModal.appointment} patient={getPatient(consultationModal.appointment.patientId)} doctor={getDoctor(consultationModal.appointment.doctorId)} existing={getConsultation(consultationModal.appointment.id)} readOnly={consultationModal.readOnly} onClose={() => setConsultationModal(null)} onSave={saveConsultation} />}

      <MedCareAssistant open={chatOpen} setOpen={setChatOpen} currentUser={currentUser} doctors={data.doctors} patients={data.patients} appointments={data.appointments} />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

// ============================================================================
// SUB-COMPONENTS (WITH IMAGE UPLOAD)
// ============================================================================

function KpiCard({ icon: Icon, label, value, iconBg }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3.5">
      <div className={`w-10 h-10 rounded-xl ${iconBg} text-white flex items-center justify-center shrink-0`}><Icon className="w-5 h-5" /></div>
      <div><p className="text-[11px] font-medium text-slate-500">{label}</p><p className="text-2xl font-extrabold text-[#0F172A] leading-tight">{value}</p></div>
    </div>
  );
}

function DoctorFormModal({ mode, doctor, onClose, onSave, showToast }) {
  const [form, setForm] = useState({
    name: doctor ? doctor.name : '',
    email: doctor ? doctor.email : '',
    password: '',
    phone: doctor ? doctor.phone : '',
    department: doctor ? doctor.department : DEPARTMENTS[0],
    specialization: doctor ? doctor.specialization : '',
    fee: doctor ? doctor.fee : 600,
    timeRange: doctor ? doctor.timeRange : '09:30 AM – 04:30 PM',
    availability: doctor ? doctor.availability : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    photo: doctor ? doctor.photo : null,
  });
  const [err, setErr] = useState('');

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    readImageFile(
      file,
      (base64) => setForm((prev) => ({ ...prev, photo: base64 })),
      (msg) => showToast(msg, 'error')
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr('');
    if (mode === 'add') {
      const pErr = validateStrongPassword(form.password);
      if (pErr) return setErr(pErr);
    }
    onSave({ ...form, fee: Number(form.fee) });
  };

  return (
    <Modal title={mode === 'edit' ? 'Edit Doctor & Photo' : 'Add New Doctor'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        {err && <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs">{err}</div>}
        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
          <Avatar name={form.name || 'DR'} photo={form.photo} size="w-14 h-14" textSize="text-sm" />
          <div className="flex-1">
            <p className="text-xs font-bold text-[#0F172A]">Doctor Profile Photo</p>
            <p className="text-[10px] text-slate-500">Optional — JPG/PNG, max 1.5 MB</p>
            <div className="flex gap-2 mt-1.5">
              <label className="cursor-pointer px-3 py-1 rounded-lg bg-[#1D56C9] text-white text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-blue-700">
                <Camera className="w-3 h-3" /> Upload Photo
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              </label>
              {form.photo && (
                <button type="button" onClick={() => setForm((p) => ({ ...p, photo: null }))} className="px-2.5 py-1 rounded-lg border border-slate-300 text-[11px] font-semibold text-slate-600">Remove</button>
              )}
            </div>
          </div>
        </div>

        <input required placeholder="Dr. Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
        <div className="grid grid-cols-2 gap-3">
          <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select>
          <input required placeholder="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
          <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
        </div>
        <input type="number" min="100" required placeholder="Fee (₹)" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
        {mode === 'add' && (
          <input type="password" required placeholder="Unique Strong Password (8+ chars, A-z, 0-9, symbol)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
        )}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold">Cancel</button>
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#1D56C9] text-white text-xs font-semibold">Save Doctor</button>
        </div>
      </form>
    </Modal>
  );
}

function DoctorProfileEditor({ doctor, currentUser, onSave, showToast }) {
  const safeDoctor = doctor || {
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    specialization: '',
    fee: 600,
    timeRange: '09:30 AM – 04:30 PM',
    photo: null,
    tone: currentUser?.tone || 'from-emerald-600 to-teal-600',
  };

  const [form, setForm] = useState({
    name: safeDoctor.name,
    phone: safeDoctor.phone,
    specialization: safeDoctor.specialization,
    fee: safeDoctor.fee,
    timeRange: safeDoctor.timeRange,
    photo: safeDoctor.photo,
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    readImageFile(
      file,
      (base64) => setForm((prev) => ({ ...prev, photo: base64 })),
      (msg) => showToast(msg, 'error')
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-xl shadow-sm space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">My Doctor Profile &amp; Photo</h2>
        <p className="text-xs text-slate-500">Upload your photo — it will appear on the Home Page slider and Doctors directory.</p>
      </div>

      <div className="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
        <Avatar name={form.name} photo={form.photo} tone={safeDoctor.tone} size="w-20 h-20" textSize="text-xl" />
        <div className="space-y-2">
          <p className="text-sm font-bold text-[#065F46]">{form.name}</p>
          <div className="flex flex-wrap gap-2">
            <label className="cursor-pointer px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
              <Camera className="w-3.5 h-3.5" /> Choose Photo from Device
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </label>
            {form.photo && (
              <button type="button" onClick={() => setForm((p) => ({ ...p, photo: null }))} className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-600">Remove</button>
            )}
          </div>
          <p className="text-[10px] text-slate-500">Supports JPG, PNG, WebP (Max 1.5 MB)</p>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Phone</label>
            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Consultation Fee (₹)</label>
            <input type="number" min="100" required value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Specialization</label>
          <input required value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Timings</label>
          <input required value={form.timeRange} onChange={(e) => setForm({ ...form, timeRange: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        </div>
        <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold shadow-sm">Save Doctor Profile &amp; Photo</button>
      </form>
    </div>
  );
}

function PatientProfileEditor({ patient, currentUser, onSave, showToast }) {
  const safePatient = patient || {
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    dob: '',
    gender: 'Male',
    bloodGroup: 'O+',
    address: '',
    photo: null,
    tone: currentUser?.tone || 'from-blue-500 to-indigo-600',
  };

  const [form, setForm] = useState({
    name: safePatient.name,
    phone: safePatient.phone,
    dob: safePatient.dob,
    gender: safePatient.gender,
    bloodGroup: safePatient.bloodGroup,
    address: safePatient.address,
    photo: safePatient.photo,
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    readImageFile(
      file,
      (base64) => setForm((prev) => ({ ...prev, photo: base64 })),
      (msg) => showToast(msg, 'error')
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-xl shadow-sm space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">My Patient Profile &amp; Photo</h2>
        <p className="text-xs text-slate-500">Upload your profile picture and keep your contact details updated.</p>
      </div>

      <div className="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-violet-50/70 border border-violet-200">
        <Avatar name={form.name} photo={form.photo} tone={safePatient.tone} size="w-20 h-20" textSize="text-xl" />
        <div className="space-y-2">
          <p className="text-sm font-bold text-[#312E81]">{form.name}</p>
          <div className="flex flex-wrap gap-2">
            <label className="cursor-pointer px-3.5 py-2 rounded-xl bg-[#4338CA] hover:bg-[#312E81] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
              <Camera className="w-3.5 h-3.5" /> Choose Photo from Device
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </label>
            {form.photo && (
              <button type="button" onClick={() => setForm((p) => ({ ...p, photo: null }))} className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-600">Remove</button>
            )}
          </div>
          <p className="text-[10px] text-slate-500">Supports JPG, PNG, WebP (Max 1.5 MB)</p>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="space-y-3">
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        <div className="grid grid-cols-3 gap-3">
          <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"><option>Male</option><option>Female</option><option>Other</option></select>
          <select value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"><option>O+</option><option>A+</option><option>B+</option><option>AB+</option><option>O-</option></select>
        </div>
        <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#1D56C9] hover:bg-blue-700 text-white text-xs font-semibold shadow-sm">Save Patient Profile &amp; Photo</button>
      </form>
    </div>
  );
}

function BookAppointmentModal({ currentUser, doctors, patients, existingAppointments, preselectedDoctorId, onClose, onBook }) {
  const [doctorId, setDoctorId] = useState(preselectedDoctorId || doctors[0]?.id || '');
  const [patientId, setPatientId] = useState(currentUser.patientId || patients[0]?.id || '');
  const [appointmentDate, setAppointmentDate] = useState(TODAY_ISO);
  const [appointmentTime, setAppointmentTime] = useState('11:30 AM');
  const [reason, setReason] = useState('');

  const isSlotBooked = existingAppointments.some((a) => a.doctorId === doctorId && a.appointmentDate === appointmentDate && a.appointmentTime === appointmentTime && ['pending', 'approved', 'completed'].includes(a.status));

  return (
    <Modal title="Book Appointment" subtitle="Duplicate bookings for the same doctor & time slot are automatically blocked." onClose={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); if (!isSlotBooked) onBook({ patientId, doctorId, appointmentDate, appointmentTime, reason: reason.trim() }); }} className="space-y-3">
        {currentUser.role === 'admin' && (
          <select value={patientId} onChange={(e) => setPatientId(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">{patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
        )}
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">{doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.department} (₹{d.fee})</option>)}</select>
        <div className="grid grid-cols-2 gap-3">
          <input type="date" required value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          <select value={appointmentTime} onChange={(e) => setAppointmentTime(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">{TIME_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}</select>
        </div>
        {isSlotBooked && <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold">This slot is already booked for the selected doctor.</div>}
        <textarea rows={3} required value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for consultation..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm resize-none" />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold">Cancel</button>
          <button type="submit" disabled={isSlotBooked} className={`px-4 py-2 rounded-xl text-xs font-semibold text-white ${isSlotBooked ? 'bg-slate-300' : 'bg-[#1D56C9] hover:bg-blue-700'}`}>Confirm Booking</button>
        </div>
      </form>
    </Modal>
  );
}

function ConsultationModal({ appointment, patient, doctor, existing, readOnly, onClose, onSave }) {
  const [diagnosis, setDiagnosis] = useState(existing?.diagnosis || '');
  const [notes, setNotes] = useState(existing?.notes || '');
  const [prescription, setPrescription] = useState(existing?.prescription || '');
  return (
    <Modal title={readOnly ? 'Consultation Summary' : 'Add Consultation'} subtitle={`${patient?.name || ''} · ${doctor?.name || ''}`} onClose={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); onSave(appointment, { diagnosis, notes, prescription }); }} className="space-y-3">
        <input required disabled={readOnly} value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="Diagnosis" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm disabled:bg-slate-50" />
        <textarea rows={3} required disabled={readOnly} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Clinical notes..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm disabled:bg-slate-50" />
        <textarea rows={3} disabled={readOnly} value={prescription} onChange={(e) => setPrescription(e.target.value)} placeholder="Prescription (Demo only)" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono disabled:bg-slate-50" />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold">{readOnly ? 'Close' : 'Cancel'}</button>
          {!readOnly && <button type="submit" className="px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-semibold">Save &amp; Complete</button>}
        </div>
      </form>
    </Modal>
  );
}

function MedCareAssistant({ open, setOpen, currentUser, doctors, patients, appointments }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ id: 'w-1', sender: 'bot', text: WELCOME_MESSAGE }]);
  const scrollRef = useRef(null);

  const quickSuggestions = useMemo(() => {
    if (currentUser?.role === 'admin') return ['Total Doctors', 'Total Patients', 'Pending Appointments', 'All Doctors'];
    if (currentUser?.role === 'doctor') return ['My Appointments', 'All Doctors', 'Clinic Timings'];
    return ['All Doctors', 'Book Appointment', 'Cardiology Doctor', 'Clinic Timings'];
  }, [currentUser]);

  useEffect(() => { if (open && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, open]);

  const handleSend = (textToSend) => {
    const clean = (textToSend !== undefined ? textToSend : input).trim();
    if (!clean) return;
    const reply = getMediCareReply(clean, { user: currentUser, doctors, patients, appointments });
    setMessages((prev) => [...prev, { id: generateId('u'), sender: 'user', text: clean }, { id: generateId('b'), sender: 'bot', text: reply }]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[375px] h-[475px] bg-white text-[#0F172A] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="px-4 py-3 bg-[#0B2240] text-white flex items-center justify-between">
            <div className="flex items-center gap-2"><MessageSquare className="w-4 h-4 text-sky-400" /><span className="text-sm font-bold">MediCare AI Assistant</span></div>
            <button type="button" onClick={() => setOpen(false)} className="text-slate-300 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-2.5 bg-slate-50">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs whitespace-pre-line leading-relaxed ${m.sender === 'user' ? 'bg-[#1D56C9] text-white rounded-br-sm' : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm'}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto">
            {quickSuggestions.map((label) => (
              <button key={label} type="button" onClick={() => handleSend(label)} className="px-2.5 py-1 rounded-full bg-blue-50 text-[#1D56C9] border border-blue-200/70 text-[11px] font-semibold whitespace-nowrap shrink-0">{label}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask in English, Hindi, or Hinglish..." className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#1D56C9]" />
            <button type="submit" className="p-2 rounded-xl bg-[#1D56C9] text-white"><Send className="w-4 h-4" /></button>
          </form>
        </div>
      )}
      <button type="button" onClick={() => setOpen((prev) => !prev)} className="h-12 px-4 rounded-full bg-[#0B2240] hover:bg-[#1D56C9] text-white shadow-xl flex items-center gap-2 text-xs font-semibold">
        {open ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4 text-sky-400" />}
        <span>{open ? 'Close' : 'MediCare Assistant'}</span>
      </button>
    </div>
  );
}