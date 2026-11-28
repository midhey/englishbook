import { ICON_PATHS, type IconName } from '../lib/iconPaths';

export type { IconName };

interface Props {
  name: IconName;
  /** Подпись для скринридера. Без неё иконка декоративная (aria-hidden). */
  label?: string;
  className?: string;
}

/** Иконка из собственного набора (src/lib/iconPaths.ts). Цвет — currentColor, толщина — --icon-stroke. */
export function Icon({ name, label, className = '' }: Props) {
  return (
    <svg
      className={`icon icon--${name}${className ? ` ${className}` : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] }}
    />
  );
}
