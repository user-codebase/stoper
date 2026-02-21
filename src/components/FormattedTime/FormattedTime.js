import styles from './FormattedTime.module.scss';

const FormattedTime = ({ time }) => {

  const formatTime = (milliseconds) => {
    const hours = Math.floor(milliseconds / 3600000);
    const minutes = Math.floor((milliseconds % 3600000) / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const ms = Math.floor((milliseconds % 1000) / 10);

    const paddedHours = String(hours).padStart(2, '0');
    const paddedMinutes = String(minutes).padStart(2, '0');
    const paddedSeconds = String(seconds).padStart(2, '0');
    const paddedMs = String(ms).padStart(2, '0');

    return `${paddedHours}:${paddedMinutes}:${paddedSeconds}.${paddedMs}`;
  };

  return (
    <div className={styles.time}>
      {formatTime(time)}
    </div>
  );
};

export default FormattedTime;
