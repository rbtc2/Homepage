'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { unlockNavWithAdminPassword } from '@/app/(site)/nav-lock/actions';

const GATE_UI = {
  ko: {
    aria: '페이지 비밀번호 확인',
    title: '비밀번호가 필요합니다',
    desc: '비밀번호를 입력하면 이 페이지의 내용을 볼 수 있습니다.',
    placeholder: '비밀번호 입력',
    submit: '확인',
    pending: '확인 중…',
    fail: '비밀번호 확인에 실패했습니다.',
  },
  en: {
    aria: 'Page password',
    title: 'Password required',
    desc: 'Enter the password to view this page.',
    placeholder: 'Password',
    submit: 'Unlock',
    pending: 'Checking…',
    fail: 'Could not verify the password.',
  },
};

export default function NavPasswordForm({ locale = 'ko' }) {
  const ui = GATE_UI[locale] ?? GATE_UI.ko;
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();

  const onSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');
    startTransition(async () => {
      try {
        const result = await unlockNavWithAdminPassword(password);
        if (!result.ok) {
          setErrorMessage(result.message ?? ui.fail);
          return;
        }
        setPassword('');
        router.refresh();
      } catch {
        setErrorMessage(ui.fail);
      }
    });
  };

  return (
    <section className="nav-lock" aria-label={ui.aria}>
      <div className="nd-secret">
        <div className="nd-secret__head">
          <span className="nd-secret__icon" aria-hidden="true">
            🔒
          </span>
          <h1 className="nd-secret__title">{ui.title}</h1>
        </div>
        <p className="nd-secret__desc">{ui.desc}</p>
        <form className="nd-secret__form" onSubmit={onSubmit}>
          <input
            type="password"
            className="nd-secret__input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={ui.placeholder}
            autoComplete="current-password"
            maxLength={100}
            required
          />
          <button type="submit" className="nd-secret__btn" disabled={isPending}>
            {isPending ? ui.pending : ui.submit}
          </button>
        </form>
        {errorMessage ? <p className="nd-secret__error">{errorMessage}</p> : null}
      </div>
    </section>
  );
}
