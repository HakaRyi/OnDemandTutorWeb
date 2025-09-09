import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.scss';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.footerContent}>
                    {/* Cột giới thiệu */}
                    <div className={`${styles.footerSection} ${styles.footerIntro}`}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <h3 className={styles.footerTitle}>Gia Sư Connect</h3>
                            <p className={styles.footerText}>
                                Nền tảng kết nối gia sư và học viên hàng đầu Việt Nam...
                            </p>
                            <div className={styles.footerSocial}>
                                <p className={styles.footerSocialText}>Theo dõi chúng tôi</p>
                                <div className={styles.footerIcons}>
                                    <button className={styles.footerIconBtn}>
                                        <Facebook size={20} />
                                    </button>
                                    <button className={styles.footerIconBtn}>
                                        <Twitter size={20} />
                                    </button>
                                    <button className={styles.footerIconBtn}>
                                        <Instagram size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Liên kết nhanh */}
                    <div className={styles.footerSection}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h4 className={styles.footerHeading}>Liên kết</h4>
                            <div className={styles.footerLinks}>
                                <a href="/about" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
                                    Về chúng tôi
                                </a>
                                <a href="/terms" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
                                    Điều khoản
                                </a>
                                <a href="/privacy" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
                                    Bảo mật
                                </a>
                                <a href="/support" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
                                    Hỗ trợ
                                </a>
                                <a href="/faq" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
                                    FAQ
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Liên hệ */}
                    <div className={styles.footerSection}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            viewport={{ once: true }}
                        >
                            <h4 className={styles.footerHeading}>Liên hệ</h4>
                            <div className={styles.footerContact}>
                                <div className={styles.footerContactItem}>
                                    <Phone size={18} className={styles.footerContactIcon} />
                                    <span className={styles.footerContactText}>0123 456 789</span>
                                </div>
                                <div className={styles.footerContactItem}>
                                    <Mail size={18} className={styles.footerContactIcon} />
                                    <span className={styles.footerContactText}>info@giasuconnect.vn</span>
                                </div>
                                <div className={styles.footerContactItem}>
                                    <MapPin size={18} className={styles.footerContactIcon} />
                                    <span className={styles.footerContactText}>
                                        123 Đường ABC, Quận 1<br />
                                        TP. Hồ Chí Minh
                                    </span>
                                </div>
                            </div>
                            <div className={styles.footerHours}>
                                <h5 className={styles.footerHoursTitle}>Giờ làm việc</h5>
                                <p className={styles.footerHoursText}>
                                    Thứ 2 - Thứ 7: 8:00 - 22:00
                                    <br />
                                    Chủ nhật: 9:00 - 21:00
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className={styles.footerDivider}></div>

                <div className={styles.footerBottom}>
                    <p className={styles.footerCopy}>© 2024 Gia Sư Connect. Tất cả quyền được bảo lưu.</p>
                    <div className={styles.footerBottomLinks}>
                        <a href="/sitemap" className={styles.footerBottomLink}>
                            Sitemap
                        </a>
                        <a href="/accessibility" className={styles.footerBottomLink}>
                            Accessibility
                        </a>
                        <a href="/careers" className={styles.footerBottomLink}>
                            Tuyển dụng
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
