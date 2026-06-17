import PropTypes from 'prop-types';

/**
 * StatCard — a presentational card displaying a single statistic.
 *
 * @param {object} props
 * @param {string} props.title  - Label shown below the value (e.g. "Total Posts").
 * @param {string|number} props.value - The metric value to display.
 * @param {string} props.icon   - Emoji or text icon rendered in the icon area.
 * @param {string} props.bgColor   - Tailwind bg-* class for the icon container (e.g. "bg-violet-100").
 * @param {string} props.textColor - Tailwind text-* class for the icon container (e.g. "text-violet-600").
 */
function StatCard({ title, value, icon, bgColor, textColor }) {
  return (
    <div className="rounded-xl bg-white shadow-md p-5 flex items-center gap-4 transition-shadow hover:shadow-lg">
      {/* Icon area */}
      <div
        className={`flex items-center justify-center w-12 h-12 rounded-lg text-2xl shrink-0 ${bgColor} ${textColor}`}
      >
        {icon}
      </div>

      {/* Text content */}
      <div className="min-w-0">
        <p className="text-sm text-gray-600 truncate">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node.isRequired,
  bgColor: PropTypes.string,
  textColor: PropTypes.string,
};

StatCard.defaultProps = {
  bgColor: 'bg-violet-100',
  textColor: 'text-violet-600',
};

export default StatCard;
