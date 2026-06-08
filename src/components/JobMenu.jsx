const JobMenu = ({ links }) => {
  if (!links || links.length === 0) {
    return <div className="job-menu-placeholder">Выберите профессию для отображения полезных ссылок</div>;
  }

  return (
    <div className="job-menu">
      <h4>Полезные ресурсы:</h4>
      <ul>
        {links.map((link, idx) => (
          <li key={idx}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JobMenu;