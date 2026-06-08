import { useState } from 'react';
import JobSelector from './JobSelector';
import JobMenu from './JobMenu';

const professions = [
  { id: 'frontend', name: 'Frontend-разработчик' },
  { id: 'backend', name: 'Backend-разработчик' },
  { id: 'devops', name: 'DevOps инженер' },
  { id: 'designer', name: 'UX/UI дизайнер' },
  { id: 'analyst', name: 'Аналитик данных' },
];

const linksByProfession = {
  frontend: [
    { title: 'React Documentation', url: 'https://react.dev' },
    { title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
    { title: 'CSS-Tricks', url: 'https://css-tricks.com' },
    { title: 'JavaScript.info', url: 'https://javascript.info' },
    { title: 'Frontend Mentor', url: 'https://www.frontendmentor.io' },
    { title: 'Vite Guide', url: 'https://vitejs.dev' },
    { title: 'Web.dev (Google)', url: 'https://web.dev' },
  ],
  backend: [
    { title: 'Node.js Docs', url: 'https://nodejs.org' },
    { title: 'Express.js', url: 'https://expressjs.com' },
    { title: 'Python (Django)', url: 'https://www.djangoproject.com' },
    { title: 'REST API Tutorial', url: 'https://restfulapi.net' },
    { title: 'PostgreSQL Wiki', url: 'https://wiki.postgresql.org' },
    { title: 'MongoDB University', url: 'https://learn.mongodb.com' },
    { title: 'GraphQL Docs', url: 'https://graphql.org' },
  ],
  devops: [
    { title: 'Docker Documentation', url: 'https://docs.docker.com' },
    { title: 'Kubernetes.io', url: 'https://kubernetes.io' },
    { title: 'Jenkins Handbook', url: 'https://www.jenkins.io/doc' },
    { title: 'Terraform Docs', url: 'https://www.terraform.io/docs' },
    { title: 'AWS Training', url: 'https://aws.amazon.com/training' },
    { title: 'Linux Journey', url: 'https://linuxjourney.com' },
    { title: 'GitLab CI/CD', url: 'https://docs.gitlab.com/ee/ci' },
  ],
  designer: [
    { title: 'Figma Resource', url: 'https://www.figma.com/resources' },
    { title: 'Adobe Color', url: 'https://color.adobe.com' },
    { title: 'UI Design Daily', url: 'https://www.uidesigndaily.com' },
    { title: 'Dribbble', url: 'https://dribbble.com' },
    { title: 'Behance', url: 'https://behance.net' },
    { title: 'Interaction Design Foundation', url: 'https://www.interaction-design.org' },
    { title: 'Google Fonts', url: 'https://fonts.google.com' },
  ],
  analyst: [
    { title: 'Kaggle Learn', url: 'https://www.kaggle.com/learn' },
    { title: 'DataCamp', url: 'https://www.datacamp.com' },
    { title: 'Pandas Docs', url: 'https://pandas.pydata.org' },
    { title: 'SQLZoo', url: 'https://sqlzoo.net' },
    { title: 'Power BI Learning', url: 'https://learn.microsoft.com/power-bi' },
    { title: 'Tableau Public', url: 'https://public.tableau.com' },
    { title: 'Towards Data Science', url: 'https://towardsdatascience.com' },
  ],
};

const JobSection = () => {
  const [selectedProf, setSelectedProf] = useState(professions[0].id);

  const currentLinks = linksByProfession[selectedProf] || [];

  return (
    <div className="job-section">
      <h3>Выбор профессии</h3>
      <JobSelector
        professions={professions}
        selectedProfession={selectedProf}
        onSelect={setSelectedProf}
      />
      <JobMenu links={currentLinks} />
    </div>
  );
};

export default JobSection;