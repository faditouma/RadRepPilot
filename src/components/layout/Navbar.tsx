import { NavLink } from 'react-router-dom';
import { RadRepPilotLogo } from '../branding/RadRepPilotLogo';
import { useI18n } from '../../i18n/I18nContext';
import { LanguageToggle } from './LanguageToggle';

type NavbarVariant = 'public' | 'app';

interface NavbarProps {
  variant?: NavbarVariant;
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/cases', label: 'Case Practice' },
  { to: '/workspace/imaging-guide', label: 'Imaging Guide' },
  { to: '/workspace/reporting', label: 'Reporting' },
  { to: '/workspace/requisitions', label: 'Requisitions' },
  { to: '/preferences', label: 'Preferences' },
  { to: '/about', label: 'About' },
];

export function Navbar({ variant = 'public' }: NavbarProps) {
  const { text } = useI18n();

  return (
    <header className={`platform-navbar ${variant}`}>
      <NavLink className="platform-brand" to="/" aria-label={text('RadRepPilot home')}>
        <RadRepPilotLogo variant="iconOnly" size={36} />
        <span>
          <strong>RadRepPilot</strong>
          <small>{text('Radiology education & imaging guide')}</small>
        </span>
      </NavLink>

      <nav className="platform-nav-links" aria-label={text('Main navigation')}>
        {navLinks.map((link) => (
          <NavLink
            className={({ isActive }) => (isActive ? 'active' : '')}
            end={link.to === '/'}
            key={link.to}
            to={link.to}
          >
            {text(link.label)}
          </NavLink>
        ))}
      </nav>

      <div className="platform-nav-actions">
        <LanguageToggle />
      </div>
    </header>
  );
}
