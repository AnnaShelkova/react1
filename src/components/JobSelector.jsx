const JobSelector = ({ professions, selectedProfession, onSelect }) => {
  return (
    <div className="job-selector">
      <label htmlFor="profession-select">Выберите профессию: </label>
      <select
        id="profession-select"
        value={selectedProfession}
        onChange={(e) => onSelect(e.target.value)}
      >
        {professions.map((prof) => (
          <option key={prof.id} value={prof.id}>
            {prof.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default JobSelector;