/**
 * Проверка письменных ответов: терпима к регистру, пробелам, пунктуации, «умным» кавычкам
 * и типовым сокращениям (don't = do not, I'm = I am, it's = it is / it has …).
 */

const SHORT_FORMS: [RegExp, string][] = [
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\bain't\b/g, 'am not'],
  [/\blet's\b/g, 'let us'],
  [/n't\b/g, ' not'],
  [/'m\b/g, ' am'],
  [/'re\b/g, ' are'],
  [/'ve\b/g, ' have'],
  [/'ll\b/g, ' will'],
];

/** Местоимения/слова, после которых 's — это is/has, а не притяжательный падеж */
const S_HOSTS = 'it|he|she|that|what|there|here|who|where|how|when|why|this|everything|nothing|something|everyone|someone|nobody';

export function basicNormalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[“”«»"]/g, '')
    .replace(/[‐-―-]/g, ' ')
    .replace(/[.,!?;:()…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Все варианты развёртывания сокращений ('s и 'd неоднозначны → несколько вариантов). */
export function expansions(text: string): string[] {
  let t = basicNormalize(text);
  t = t.replace(/\bcan not\b/g, 'cannot');
  for (const [re, full] of SHORT_FORMS) t = t.replace(re, full);
  let variants = [t];
  const sRe = new RegExp(`\\b(${S_HOSTS})'s\\b`);
  for (let guard = 0; guard < 6 && variants.some(v => sRe.test(v)); guard++) {
    variants = variants.flatMap(v => (sRe.test(v) ? [v.replace(sRe, '$1 is'), v.replace(sRe, '$1 has')] : [v]));
  }
  const dRe = /\b(\w+)'d\b/;
  for (let guard = 0; guard < 6 && variants.some(v => dRe.test(v)); guard++) {
    variants = variants.flatMap(v => (dRe.test(v) ? [v.replace(dRe, '$1 would'), v.replace(dRe, '$1 had')] : [v]));
  }
  return [...new Set(variants.map(v => v.replace(/\s+/g, ' ').trim()))];
}

export function isAnswerCorrect(input: string, accepted: readonly string[]): boolean {
  if (!basicNormalize(input)) return false;
  const mine = new Set(expansions(input));
  return accepted.some(a => expansions(a).some(v => mine.has(v)));
}

const SUBORDINATORS = /^(If|When|Unless|As soon as|Before|After|Until|While|Although|Because|Once|In case|As long as)\s+(.+?),\s+(.+?)([.?!])$/;

/**
 * Допустимые порядки для «собери предложение»: сам ответ, явные alternatives и, если ответ начинается с придаточного
 * («If it rains, we'll stay home.»), — вариант с придаточным в конце («We'll stay home if it rains.»).
 */
export function orderAnswers(answer: string, alternatives: readonly string[] = []): string[] {
  const out = [answer, ...alternatives];
  const m = answer.match(SUBORDINATORS);
  if (m) {
    const [, conj, sub, main, end] = m;
    const lowered = conj!.charAt(0).toLowerCase() + conj!.slice(1);
    out.push(`${main!.charAt(0).toUpperCase()}${main!.slice(1)} ${lowered} ${sub}${end}`);
  }
  return out;
}

/** Доля совпавших слов (для произношения: распознанный текст против эталона), 0..1 */
export function wordOverlap(expected: string, heard: string): number {
  const exp = expansions(expected)[0]!.split(' ').filter(Boolean);
  const got = new Set(expansions(heard)[0]!.split(' ').filter(Boolean));
  if (!exp.length) return 0;
  const hit = exp.filter(w => got.has(w)).length;
  return hit / exp.length;
}
