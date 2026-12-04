'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { updateNavVisibility } from './actions';

export default function MenuVisibilityForm({
  tree,
  initialHiddenKeys,
  initialLockedKeys,
  canSave = true,
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [hiddenKeys, setHiddenKeys] = useState(initialHiddenKeys);
  const [lockedKeys, setLockedKeys] = useState(initialLockedKeys);
  const [message, setMessage] = useState(null);
  const hidden = new Set(hiddenKeys);
  const locked = new Set(lockedKeys);

  const setKeyHidden = (key, nextHidden) => {
    setHiddenKeys((prev) => {
      const next = new Set(prev);
      if (nextHidden) next.add(key);
      else next.delete(key);
      return [...next];
    });
  };

  const setKeyLocked = (key, nextLocked) => {
    setLockedKeys((prev) => {
      const next = new Set(prev);
      if (nextLocked) next.add(key);
      else next.delete(key);
      return [...next];
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(null);
    startTransition(async () => {
      try {
        await updateNavVisibility(hiddenKeys, lockedKeys);
        setMessage({ type: 'ok', text: '저장했습니다. 국문·영문 사이트에 반영됩니다.' });
        router.refresh();
      } catch (err) {
        setMessage({
          type: 'err',
          text: err?.message ?? '저장에 실패했습니다. 잠시 후 다시 시도해 주세요.',
        });
      }
    });
  };

  return (
    <form className="adm-settings__card adm-settings__card--page adm-settings__card--menus" onSubmit={handleSubmit}>
      <div className="adm-settings__card-bd">
        <p className="adm-settings__card-desc adm-settings__card-desc--top">
          표시를 끄면 헤더에서만 빠집니다. 페이지 주소는 그대로 열립니다. 대분류를 끄면 그 아래 메뉴도
          헤더에서 함께 숨겨지고, 다시 켜면 소메뉴는 저장해 둔 상태로 돌아옵니다. 비밀번호를 켜면 그
          소메뉴와 상세 페이지는 관리자 비밀번호를 입력해야 내용이 보입니다. 한 번 통과하면 다른 보호
          페이지도 함께 열립니다.
        </p>

        <div className="adm-nav-vis">
          {tree.map((section) => {
            const sectionVisible = !hidden.has(section.id);
            return (
              <fieldset key={section.id} className="adm-nav-vis__section">
                <label className="adm-nav-vis__row adm-nav-vis__row--section">
                  <input
                    type="checkbox"
                    checked={sectionVisible}
                    onChange={(ev) => setKeyHidden(section.id, !ev.target.checked)}
                  />
                  <span>{section.label}</span>
                </label>
                <ul className="adm-nav-vis__children">
                  {section.children.map((child) => (
                    <li key={child.key} className="adm-nav-vis__child">
                      <label
                        className={`adm-nav-vis__row${sectionVisible ? '' : ' adm-nav-vis__row--muted'}`}
                      >
                        <input
                          type="checkbox"
                          checked={!hidden.has(child.key)}
                          disabled={!sectionVisible}
                          onChange={(ev) => setKeyHidden(child.key, !ev.target.checked)}
                        />
                        <span>{child.label}</span>
                      </label>
                      <label className="adm-nav-vis__row adm-nav-vis__lock">
                        <input
                          type="checkbox"
                          checked={locked.has(child.key)}
                          onChange={(ev) => setKeyLocked(child.key, ev.target.checked)}
                        />
                        <span>비밀번호</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            );
          })}
        </div>

        {message ? (
          <p
            className={
              message.type === 'ok'
                ? 'adm-settings__feedback adm-settings__feedback--ok'
                : 'adm-settings__feedback adm-settings__feedback--err'
            }
            role="status"
          >
            {message.text}
          </p>
        ) : null}

        <div className="adm-settings__actions">
          <button type="submit" className="an-btn an-btn--primary" disabled={pending || !canSave}>
            {pending ? '저장 중…' : '저장'}
          </button>
        </div>
      </div>
    </form>
  );
}
