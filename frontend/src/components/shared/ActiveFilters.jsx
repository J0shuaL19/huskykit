import PropTypes from 'prop-types';
import { topicLabel } from '../../academicOptions';
import styles from './ActiveFilters.module.css';
const labels = {
  keyword: 'Keyword',
  topic: 'Topic',
  program: 'Program',
  courseCode: 'Course',
  neighborhood: 'Neighborhood',
  budgetLevel: 'Budget',
};
function ActiveFilters({ values, onRemove, onClear }) {
  const active = Object.entries(values).filter(([, value]) => value);
  if (!active.length) return null;
  return (
    <div role="group" aria-label="Active filters" className={styles.filters}>
      {active.map(([key, value]) => {
        const text = labels[key] + ' · ' + (key === 'topic' ? topicLabel(value) : value);
        return (
          <button
            type="button"
            key={key}
            aria-label={'Remove ' + text}
            onClick={() => onRemove(key)}
          >
            {text} <span aria-hidden="true">×</span>
          </button>
        );
      })}
      <button type="button" onClick={onClear}>
        Clear all
      </button>
    </div>
  );
}
ActiveFilters.propTypes = {
  values: PropTypes.objectOf(PropTypes.string).isRequired,
  onRemove: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};
export default ActiveFilters;
