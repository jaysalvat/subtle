/** First visit (and the name in the top bar): what the app is, its film, the demo or one's own files. */
import { useState } from 'react';
import { t } from '../../i18n';
import { demoCredit, hasDemo, openDemo, promo, stopDemo, useDemo } from '../../store/demo';
import { useApp } from '../../store/store';
import { Logo, Play } from '../Icons';
import { ProgressBand } from '../Progress';
import { Dialog } from './Dialog';

export function WelcomeDialog() {
  const loading = useDemo((s) => s.loading);
  const hasDoc = useApp((s) => !!s.doc);
  const [playing, setPlaying] = useState(false);
  const tw = t.welcome;
  const close = () => {
    stopDemo();
    useApp.getState().openDialog(null);
  };

  return (
    <Dialog
      title={tw.title}
      heading={
        <span className="welcome-brand">
          <Logo size={42} />
          <span>
            {t.app}
            <span className="welcome-tagline">{tw.tagline}</span>
          </span>
        </span>
      }
      onClose={close}
      footer={
        <>
          <button className={`btn ${hasDemo && !hasDoc ? '' : 'primary'}`} onClick={close}>
            {hasDoc ? tw.back : tw.ownFiles}
          </button>
          {hasDemo && (
            <button className={`btn ${hasDoc ? '' : 'primary'}`} disabled={!!loading} onClick={() => void openDemo()}>
              {tw.demo}
            </button>
          )}
        </>
      }
    >
      <p className="welcome-text">{tw.text}</p>
      {promo &&
        (playing ? (
          <video className="welcome-film" src={promo.video} poster={promo.picture} crossOrigin="anonymous" controls autoPlay playsInline>
            <track kind="captions" srcLang="en" label="English" src={promo.captions} />
          </video>
        ) : (
          <button className="welcome-film" aria-label={tw.watch} onClick={() => setPlaying(true)}>
            <img src={promo.picture} alt="" />
            <span className="welcome-play">
              <Play />
            </span>
            <span className="welcome-caption">{tw.watch}</span>
          </button>
        ))}
      {loading ? (
        <ProgressBand
          variant="plain"
          title={tw.loading}
          done={loading.done}
          total={loading.total}
          show="percent"
          startedAt={loading.startedAt}
          onStop={stopDemo}
        />
      ) : (
        hasDemo && <p className="note">{tw.demoHint(demoCredit)}</p>
      )}
    </Dialog>
  );
}
