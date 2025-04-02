import AboutSvg from "@assets/icons/AboutIconsHeader.svg";
import Discipline from "@assets/icons/desciplineIcons.svg";
import Teachers from "@assets/icons/teacherIcons.svg";
import Questions from "@assets/icons/questionIcons.svg";

export const menuItems = [
  { id: 1, text: 'О нас', icon: AboutSvg, scrollKey: 'about' },
  { id: 2, text: 'Дисциплины', icon: Discipline, scrollKey: 'disciplinesGrid' },
  { id: 3, text: 'Преподаватели', icon: Teachers, scrollKey: 'teachers' },
  { id: 4, text: 'Ответы на вопросы', icon: Questions, scrollKey: 'faq' },
];
