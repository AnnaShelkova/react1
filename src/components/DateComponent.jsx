const DateComponent = () => {
  const currentDate = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = currentDate.toLocaleDateString('ru-RU', options);

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #fef9e6, #fff6e0)', 
      borderRadius: '1rem', 
      padding: '1rem 2rem',
      boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
      border: '1px solid #ffe6b3'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '2rem' }}>📆</span>
        <div>
          <h3 style={{ margin: 0, fontWeight: 600, color: '#0f2f3f' }}>Сегодняшняя дата</h3>
          <p style={{ margin: '4px 0 0', fontSize: '1.25rem', fontWeight: 500, color: '#2c5282' }}>{formattedDate}</p>
        </div>
      </div>
    </div>
  );
};

export default DateComponent;