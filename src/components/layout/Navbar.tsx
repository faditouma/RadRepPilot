import { NavLink } from 'react-router-dom';
import { RadRepPilotLogo } from '../branding/RadRepPilotLogo';
import { useI18n } from '../../i18n/I18nContext';
import { LanguageToggle } from './LanguageToggle';
import { CompassIcon, ScanIcon, ShieldCheckIcon, TemplateIcon } from '../../v2/V2Icons';

const navLinks = [
  { to: '/cases', label: 'Case Studio', Icon: ScanIcon },
  { to: '/imaging', label: 'Imaging Selector', Icon: CompassIcon },
  { to: '/templates', label: 'Templates', Icon: TemplateIcon },
  { to: '/about', label: 'Governance', Icon: ShieldCheckIcon },
];

export function Navbar() {
  const { text } = useI18n();

  return (
    <header className="v2-navbar">
      <div className="v2-navbar-inner">
        <NavLink className="v2-brand" to="/" aria-label={text('RadRepPilot home')}>
          <RadRepPilotLogo variant="iconOnly" size={30} />
          <span>RadRepPilot</span>
        </NavLink>

        <nav className="v2-nav-links" aria-label={text('Main navigation')}>
          {navLinks.map(({ to, label, Icon }) => (
            <NavLink className={({ isActive }) => (isActive ? 'active' : '')} key={to} to={to}>
              <Icon size={16} />
              <span>{text(label)}</span>
            </NavLink>
          ))}
        </nav>

        <div className="v2-nav-right">
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
