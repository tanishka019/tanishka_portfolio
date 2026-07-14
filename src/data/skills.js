// src/data/skills.js — Tanishka's real tech stack

export const skills = [
  // Languages
  { id: 1,  name: 'C',           icon: 'TbLetterC',      category: 'Languages',         level: 70, color: '#44DFFF' },
  { id: 2,  name: 'C++',         icon: 'TbLetterCPlus',  category: 'Languages',         level: 65, color: '#5CDB6F' },
  { id: 3,  name: 'Python',      icon: 'FaPython',        category: 'Languages',         level: 72, color: '#FFAC1C' },

  // Web Dev
  { id: 4,  name: 'HTML',        icon: 'FaHtml5',         category: 'Web Dev',           level: 85, color: '#E34F26' },
  { id: 5,  name: 'CSS',         icon: 'FaCss3Alt',       category: 'Web Dev',           level: 80, color: '#1572B6' },
  { id: 6,  name: 'JavaScript',  icon: 'SiJavascript',    category: 'Web Dev',           level: 65, color: '#F7DF1E' },
  { id: 7,  name: 'React',       icon: 'FaReact',         category: 'Web Dev',           level: 68, color: '#61DAFB' },
  { id: 8,  name: 'Bootstrap',   icon: 'SiBootstrap',     category: 'Web Dev',           level: 70, color: '#7952B3' },

  // Python Libraries
  { id: 9,  name: 'Pandas',      icon: 'SiPandas',        category: 'Python Libraries',  level: 65, color: '#130754' },
  { id: 10, name: 'NumPy',       icon: 'SiNumpy',         category: 'Python Libraries',  level: 63, color: '#4DABCF' },
  { id: 11, name: 'Matplotlib',  icon: 'SiPlotly',        category: 'Python Libraries',  level: 60, color: '#11557C' },
  { id: 12, name: 'Seaborn',     icon: 'SiPlotly',        category: 'Python Libraries',  level: 58, color: '#5CDB6F' },

  // Database
  { id: 13, name: 'MySQL',       icon: 'SiMysql',         category: 'Database',          level: 62, color: '#4479A1' },

  // Other Tools
  { id: 14, name: 'Canva',       icon: 'SiCanva',         category: 'Other',             level: 88, color: '#00C4CC' },
  { id: 15, name: 'MS Office',   icon: 'SiMicrosoftoffice', category: 'Other',           level: 82, color: '#D83B01' },
];

export const toolCategories = ['All', 'Languages', 'Web Dev', 'Python Libraries', 'Database', 'Other'];

export const stats = [
  { value: 2,  suffix: '',   label: 'Websites Built'  },
  { value: 5,  suffix: '+',  label: 'Technologies'    },
  { value: 15, suffix: '+',  label: 'Skills Learning' },
  { value: 1,  suffix: '+',  label: 'Year of Coding'  },
];
