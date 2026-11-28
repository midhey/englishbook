import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { tutor } from '../../content/tutor';
import { exportState, importState, resetState } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';

export function NotFound() {
  usePageTitle('Страница не найдена');
  return (
    <div className="container page page--narrow">
      <p className="hand">Oops…</p>
      <h1>Такой страницы нет</h1>
      <p>Возможно, ссылка устарела. Начни с главной или открой курс.</p>
      <p className="row">
        <Link className="btn btn--accent" to="/">
          На главную
        </Link>
        <Link className="btn btn--ghost" to="/course">
          К курсу
        </Link>
      </p>
    </div>
  );
}

export function ComingSoon({ title }: { title: string }) {
  usePageTitle(title);
  return (
    <div className="container page page--narrow">
      <h1>{title}</h1>
      <p>Раздел в работе — скоро здесь появится.</p>
    </div>
  );
}

export function DataControls() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  const download = () => {
    const blob = new Blob([exportState()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `englishbook-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage('Файл с прогрессом сохранён.');
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    const error = await importState(await file.text());
    setMessage(error ?? 'Прогресс загружен из файла.');
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="card stack">
      <h2 className="card__title">Мой прогресс</h2>
      <p className="muted">Прогресс хранится только в этом браузере. Чтобы перенести его на другое устройство, сохрани файл и загрузи его там.</p>
      <div className="row">
        <button type="button" className="btn btn--ghost" onClick={download}>
          Сохранить в файл
        </button>
        <label className="btn btn--ghost">
          Загрузить из файла
          <input ref={fileRef} type="file" accept="application/json,.json" className="visually-hidden" onChange={e => onFile(e.target.files?.[0])} />
        </label>
        <button
          type="button"
          className="btn btn--link"
          onClick={() => {
            if (window.confirm('Удалить весь прогресс в этом браузере? Это нельзя отменить.')) {
              resetState();
              setMessage('Прогресс очищен.');
            }
          }}
        >
          Сбросить всё
        </button>
      </div>
      {message && (
        <p role="status" className="small">
          {message}
        </p>
      )}
    </div>
  );
}

export function About() {
  usePageTitle('О проекте');
  return (
    <div className="container page page--narrow prose">
      <h1>О проекте</h1>
      <p>
        EnglishBook — бесплатный тренажёр английского по уровням CEFR от A1 до C2. Здесь можно определить свой уровень,
        проходить короткие уроки с упражнениями на грамматику, лексику, чтение, аудирование и произношение, вести личный
        словарь с интервальными повторениями и следить за прогрессом.
      </p>
      <p>
        Всё учебное — бесплатно и без регистрации. Упражнения и тексты написаны специально для проекта. Озвучка работает
        через синтезатор речи вашего браузера, распознавание речи — там, где браузер его поддерживает.
      </p>
      <h2>Кто стоит за проектом</h2>
      <p>
        Проект сделан для учеников и всех, кто учит английский сам. Если хочется заниматься с живым преподавателем —
        {' '}
        {tutor.name} ведёт индивидуальные онлайн-занятия: <a href={tutor.landingUrl} target="_blank" rel="noopener">{tutor.brand}</a>.
      </p>
      <h2>Как устроено хранение</h2>
      <p>
        Аккаунтов нет. Прогресс хранится в браузере; его можно сохранить в файл и перенести. Подробнее — в{' '}
        <Link to="/privacy">политике конфиденциальности</Link>.
      </p>
    </div>
  );
}

export function Privacy() {
  usePageTitle('Конфиденциальность');
  return (
    <div className="container page page--narrow prose">
      <h1>Политика конфиденциальности</h1>
      <p>Коротко: приложение не собирает о вас данных и ничего не отправляет на сервер.</p>
      <h2>Что хранится в браузере</h2>
      <ul>
        <li>результат теста уровня, пройденные уроки и баллы;</li>
        <li>личный словарь и расписание повторений;</li>
        <li>опыт, серия дней, достижения, дневная цель;</li>
        <li>имя для сертификата, если вы его ввели;</li>
        <li>настройки: тема оформления, скрытые подсказки.</li>
      </ul>
      <p>
        Эти данные лежат в localStorage вашего браузера и никуда не передаются. Удалить их можно кнопкой «Сбросить всё» ниже
        или очисткой данных сайта в браузере.
      </p>
      <h2>Озвучка и распознавание речи</h2>
      <p>
        Озвучка использует встроенный синтезатор речи браузера. Распознавание речи (упражнения на произношение) — тоже
        встроенная функция браузера; некоторые браузеры (например, Chrome) обрабатывают запись на серверах своего
        производителя. Микрофон включается только по вашему нажатию.
      </p>
      <h2>Что уходит при заявке на занятие</h2>
      <p>
        Кнопки записи ведут на сайт преподавателя <a href={tutor.landingUrl} target="_blank" rel="noopener">{tutor.brand}</a> или в
        Telegram. В ссылке на запись передаются только уровень по тесту и навыки, которые стоит подтянуть, — без личных данных.
        Имя и контакт вы указываете уже в форме на сайте преподавателя, и на них распространяется его{' '}
        <a href="https://vallexeng.ru/privacy/" target="_blank" rel="noopener">
          политика обработки персональных данных
        </a>
        .
      </p>
      <h2>Аналитика и cookies</h2>
      <p>Счётчиков, рекламных трекеров и cookies нет.</p>
      <DataControls />
    </div>
  );
}
