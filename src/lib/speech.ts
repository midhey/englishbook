/** Озвучка (speechSynthesis) и распознавание речи (SpeechRecognition) с мягкой деградацией. */
import { useEffect, useState } from 'react';

export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter(v => v.lang?.toLowerCase().startsWith('en'));
  const score = (v: SpeechSynthesisVoice) =>
    (v.lang === 'en-US' ? 3 : v.lang === 'en-GB' ? 2 : 1) + (v.localService ? 0.5 : 0) + (/natural|neural|google/i.test(v.name) ? 1 : 0);
  return voices.sort((a, b) => score(b) - score(a))[0];
}

export function speak(text: string, rate = 0.92): Promise<void> {
  if (!isTtsSupported()) return Promise.resolve();
  return new Promise(resolve => {
    const synth = window.speechSynthesis;
    synth.cancel();
    // «Woman: … Man: …» — читаем реплики, не имена ролей
    const clean = text.replace(/(^|\n|\.\s+)([A-Z][a-z]+):\s*/g, '$1');
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'en-US';
    u.rate = rate;
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    synth.speak(u);
  });
}

export function stopSpeaking(): void {
  if (isTtsSupported()) window.speechSynthesis.cancel();
}

/** Голоса в Chrome подгружаются асинхронно — хук, чтобы перерисоваться, когда они появятся. */
export function useVoicesReady(): boolean {
  const [ready, setReady] = useState(() => isTtsSupported() && window.speechSynthesis.getVoices().length > 0);
  useEffect(() => {
    if (!isTtsSupported() || ready) return;
    const onVoices = () => setReady(true);
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
  }, [ready]);
  return ready;
}

/* ---------- Распознавание ---------- */

interface RecognitionResultLike {
  0: { transcript: string };
  length: number;
  [index: number]: { transcript: string };
}
interface RecognitionEventLike {
  results: { length: number; [index: number]: RecognitionResultLike };
}
interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: RecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionCtor = new () => RecognitionLike;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isRecognitionSupported(): boolean {
  return recognitionCtor() !== null;
}

export class RecognitionError extends Error {}

/** Слушает одну фразу; возвращает варианты распознанного текста. */
export function listenOnce(timeoutMs = 9000): { promise: Promise<string[]>; abort: () => void } {
  const Ctor = recognitionCtor();
  if (!Ctor) return { promise: Promise.reject(new RecognitionError('unsupported')), abort: () => {} };
  const rec = new Ctor();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const promise = new Promise<string[]>((resolve, reject) => {
    let done = false;
    const finish = (fn: () => void) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      fn();
    };
    rec.onresult = e => {
      const result = e.results[0];
      const list: string[] = [];
      if (result) for (let i = 0; i < result.length; i++) list.push(result[i]!.transcript);
      finish(() => resolve(list));
    };
    rec.onerror = e => finish(() => reject(new RecognitionError(e.error)));
    rec.onend = () => finish(() => resolve([]));
    timer = setTimeout(() => {
      rec.abort();
      finish(() => resolve([]));
    }, timeoutMs);
    try {
      rec.start();
    } catch (err) {
      finish(() => reject(new RecognitionError(String(err))));
    }
  });
  return { promise, abort: () => rec.abort() };
}
