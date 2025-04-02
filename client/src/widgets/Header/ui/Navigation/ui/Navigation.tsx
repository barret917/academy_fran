import { useLocation, useNavigate } from 'react-router-dom';
import { NavMenu, NavList,NavItemElement,Icon} from './Navigation.styled';
import { useWindowSize } from 'react-use';

export const Navigation = ({ items }: any) => {

    const { width } = useWindowSize();
    const location = useLocation();
    const navigate = useNavigate();

    const scrollToSection = (id: string) => {
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    };
  return (
    <NavMenu>
      <NavList>
        {items.map(({ path, text, icon, scrollKey }: any) => (
          <NavItemElement onClick={() => scrollToSection(scrollKey)} key={text}>
            <Icon src={icon} alt={text} />
            {width > 1044 && <span>{text}</span>}
          </NavItemElement>
        ))}
      </NavList>
    </NavMenu>
  );
};
