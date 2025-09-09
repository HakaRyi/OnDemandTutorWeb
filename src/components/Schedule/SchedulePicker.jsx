// SchedulePicker.js
import React, { useState } from 'react';
import styles from './SchedulePicker.module.scss';
import { Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

const DAYS = [
    { id: 'mon', label: 'Thứ 2' },
    { id: 'tue', label: 'Thứ 3' },
    { id: 'wed', label: 'Thứ 4' },
    { id: 'thu', label: 'Thứ 5' },
    { id: 'fri', label: 'Thứ 6' },
    { id: 'sat', label: 'Thứ 7' },
    { id: 'sun', label: 'Chủ Nhật' },
];

export default function SchedulePicker({ value = {}, onApply, onClose }) {
    const [selectedDays, setSelectedDays] = useState([]);
    const [fromTime, setFromTime] = useState('08:00');
    const [toTime, setToTime] = useState('10:00');
    const [schedules, setSchedules] = useState(value || {});
    const [warning, setWarning] = useState('');

    const adjustTime = (type, direction) => {
        const time = type === 'from' ? fromTime : toTime;
        const [hour, minute] = time.split(':').map(Number);
        let total = hour * 60 + minute + (direction === 'up' ? 15 : -15);
        total = Math.max(0, Math.min(1439, total));
        const newTime = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
        type === 'from' ? setFromTime(newTime) : setToTime(newTime);
    };

    const handleDayToggle = (id) => {
        setSelectedDays((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]));
    };

    const handleAddSchedule = () => {
        if (fromTime >= toTime) {
            setWarning('⚠ Giờ bắt đầu phải nhỏ hơn giờ kết thúc!');
            return;
        }

        const newSchedules = { ...schedules };
        let hasConflict = false;

        selectedDays.forEach((dayId) => {
            if (newSchedules[dayId]) {
                hasConflict = true;
            } else {
                newSchedules[dayId] = { start: fromTime, end: toTime };
            }
        });

        if (hasConflict) {
            setWarning('⚠ Đã tồn tại lịch trong một số ngày đã chọn!');
            return;
        }

        setSchedules(newSchedules);
        setWarning('');
        onApply?.(newSchedules);
    };

    return (
        <div className={styles.overlay}>
            <motion.div
                className={styles.popup}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
            >
                <h3 className={styles.popupTitle}>🗓️ Chọn lịch học</h3>

                {warning && <div className={styles.alert}>⚠ {warning}</div>}

                <div className={styles.days}>
                    {DAYS.map((day) => (
                        <label key={day.id} className={styles.dayLabel}>
                            <input
                                type="checkbox"
                                checked={selectedDays.includes(day.id)}
                                onChange={() => handleDayToggle(day.id)}
                                className={styles.dayCheckbox}
                            />
                            {day.label}
                        </label>
                    ))}
                </div>

                <div className={styles.interval}>
                    <div className={styles.timeBox}>
                        <label>Từ giờ</label>
                        <div className={styles.timeInputGroup}>
                            <button onClick={() => adjustTime('from', 'down')} className={styles.iconButton}>
                                <Minus size={12} />
                            </button>
                            <input
                                type="text"
                                value={fromTime}
                                onChange={(e) => setFromTime(e.target.value)}
                                className={styles.timeInput}
                            />
                            <button onClick={() => adjustTime('from', 'up')} className={styles.iconButton}>
                                <Plus size={12} />
                            </button>
                        </div>
                    </div>

                    <div className={styles.timeBox}>
                        <label>Đến giờ</label>
                        <div className={styles.timeInputGroup}>
                            <button onClick={() => adjustTime('to', 'down')} className={styles.iconButton}>
                                <Minus size={12} />
                            </button>
                            <input
                                type="text"
                                value={toTime}
                                onChange={(e) => setToTime(e.target.value)}
                                className={styles.timeInput}
                            />
                            <button onClick={() => adjustTime('to', 'up')} className={styles.iconButton}>
                                <Plus size={12} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bảng lịch hiện tại */}
                <table className={styles.scheduleTable}>
                    <thead>
                        <tr>
                            <th>Ngày</th>
                            <th>Thời gian</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(schedules).map(([dayId, time]) => (
                            <tr key={dayId}>
                                <td>{DAYS.find((d) => d.id === dayId)?.label}</td>
                                <td>
                                    {time.start} → {time.end}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className={styles.actions}>
                    <button onClick={onClose} className={styles.closeBtn}>
                        Huỷ
                    </button>
                    <button
                        onClick={handleAddSchedule}
                        className={styles.primaryBtn}
                        disabled={selectedDays.length === 0 || fromTime >= toTime}
                    >
                        📅 Thêm lịch
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
