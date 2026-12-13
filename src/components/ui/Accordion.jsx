/**
 * Akordeon: lista pytań, z których otwarte jest najwyżej jedno.
 *
 * Stan `openIndex` (useState) trzyma numer otwartej pozycji (null = wszystkie zamknięte).
 * Kliknięcie w otwartą pozycję ją zamyka, w inną – otwiera tę i zamyka poprzednią.
 *
 * @param {{ question: string, answer: string }[]} items
 * @param {number|null} defaultOpenIndex  która pozycja jest otwarta na starcie
 */
import { useId, useState } from 'react';
import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './Accordion.module.css';

export default function Accordion({ items, defaultOpenIndex = null, className }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  // useId daje unikalny prefiks – łączy przycisk z panelem (aria-controls) bez kolizji id
  const baseId = useId();

  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index));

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
            {/* hidden ukrywa zamkniętą odpowiedź także przed czytnikiem ekranu */}
            <p id={panelId} className={styles.panel} hidden={!isOpen}>
              {item.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
