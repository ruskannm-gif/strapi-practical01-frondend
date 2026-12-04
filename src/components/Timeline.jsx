export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <div className="timeline-item" key={i}>
          <div className="when">
            <h4>{item.place}</h4>
            <span>{item.period}</span>
          </div>
          <div className="what">
            <h4>{item.title}</h4>
            <p>{item.text}</p>
            {item.bullets && (
              <ul>
                {item.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
