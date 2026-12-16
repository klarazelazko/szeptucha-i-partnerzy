import { useState } from 'react';
import styles from './LanguageSwitch.module.css';

const LANGUAGES = ['PL', 'EN'];

// PRZELACZNIK PL/EN – NA RAZIE ZMIENIA TYLKO NAPIS (TLUMACZENIA POZNIEJ)
export default function LanguageSwitch() {
  const [language, setLanguage] = useState(LANGUAGES[0]);

  const toggle = () => setLanguage((current) => (current === 'PL' ? 'EN' : 'PL'));

  return (
    <button type="button" className={styles.switch} onClick={toggle} aria-label="Zmień język">
      {language}
    </button>
  );
}
