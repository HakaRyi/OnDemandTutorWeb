import React from 'react';
import styles from './Card.module.scss';

const Card = ({ avatar, header, subHeader, body, footer, actions }) => {
    return (
        <div className={styles.card}>
            {avatar && <div className={styles.avatar}>{avatar}</div>}
            <div className={styles.info}>
                {header && <h3 className={styles.header}>{header}</h3>}
                {subHeader && <p className={styles.subHeader}>{subHeader}</p>}
                {body && <div className={styles.body}>{body}</div>}
                {footer && <div className={styles.footer}>{footer}</div>}
                {actions && <div className={styles.actions}>{actions}</div>}
            </div>
        </div>
    );
};

export default Card;
