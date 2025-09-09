import classNames from 'classnames/bind';
import styles from './Image.module.scss';

import defaultAvt from '~/assets/images/defaultAvt.png';

const cx = classNames.bind(styles);

function Image({ src, alt, className }) {
    let imgSrc = '';
    if (src) {
        imgSrc = src;
    } else {
        imgSrc = defaultAvt;
    }

    return <img className={cx(className)} src={imgSrc} alt={alt} />;
}

export default Image;
