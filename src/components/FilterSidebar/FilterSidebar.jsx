// src/components/FilterSidebar/FilterSidebar.jsx
import React from 'react';
import styles from './FilterSidebar.module.scss';
import { FaBook, FaGraduationCap, FaInfoCircle, FaRedo } from 'react-icons/fa';
import { subjects } from '~/assets/constants/subject';
import { grades } from '~/assets/constants/grade';
import { locations } from '~/assets/constants/location';

export default function FilterSidebar({ filters, onChange, type = 'tutor' }) {
    const resetFilters = () => {
        onChange({
            subjects: '',
            levels: '',
            location: '',
        });
    };

    const handleSubjectChange = (sub) => {
        onChange({
            subjects: sub,
            levels: '',
            location: '',
        });
    };

    const handleLevelChange = (level) => {
        onChange({
            subjects: '',
            levels: level,
            location: '',
        });
    };

    const handleLocationChange = (loc) => {
        onChange({
            subjects: '',
            levels: '',
            location: loc,
        });
    };

    return (
        <div className={styles.sidebar}>
            <div className={styles.headingWrapper}>
                <h3 className={styles.heading}>
                    <FaBook className={styles.icon} /> Bộ lọc {type === 'tutor' ? 'gia sư' : 'yêu cầu'}
                </h3>
                <button className={styles.resetButton} onClick={resetFilters}>
                    <FaRedo /> Làm mới
                </button>
            </div>

            {/* Môn học */}
            <section>
                <h4 className={styles.title}>
                    <FaBook className={styles.icon} /> Môn học
                </h4>
                <div className={styles.grid3}>
                    {subjects.map((sub) => (
                        <label key={sub} className={styles.radio}>
                            <input
                                type="radio"
                                name="subject"
                                checked={filters.subjects === sub}
                                onChange={() => handleSubjectChange(sub)}
                            />
                            {sub}
                        </label>
                    ))}
                </div>
            </section>

            {/* Lớp học */}
            <section>
                <h4 className={styles.title}>
                    <FaGraduationCap className={styles.icon} /> Lớp
                </h4>
                <div className={styles.grid3}>
                    {grades.map((g) => (
                        <label key={g} className={styles.radio}>
                            <input
                                type="radio"
                                name="level"
                                checked={filters.levels === g}
                                onChange={() => handleLevelChange(g)}
                            />
                            {g}
                        </label>
                    ))}
                </div>
            </section>

            {/* Khu vực */}
            <section>
                <h4 className={styles.title}>
                    <FaInfoCircle className={styles.icon} /> Khu vực
                </h4>
                <input
                    className={styles.input}
                    list="location-options"
                    placeholder="Nhập hoặc chọn khu vực"
                    value={filters.location || ''}
                    onChange={(e) => handleLocationChange(e.target.value)}
                />
                <datalist id="location-options">
                    {Array.isArray(locations) && locations.map((loc) => <option key={loc.value} value={loc.name} />)}
                </datalist>
            </section>
        </div>
    );
}
