import { useId, useState } from 'react';
import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './Accordion.module.css';

// Akordeon: otwarta najwyżej jedna pozycja (openIndex, null = wszystkie zamknięte)
export default function Accordion({ items, defaultOpenIndex = null, className }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  // useId: unikalne id do połączenia przycisku z panelem (aria-controls)
  const baseId = useId();

  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index)); // klik w otwartą zamyka

  return (
    <div className={cx(styles.accordion, className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <Icon name="expandMore" className={cx(styles.icon, isOpen && styles.iconOpen)} />
              </button>
            </h3>
            {/* hidden: chowa też przed czytnikiem ekranu */}
            <p id={panelId} className={styles.panel} hidden={!isOpen}>
              {item.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
