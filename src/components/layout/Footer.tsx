import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';

export function Footer() {
  const { text } = useI18n();
  return (
    <footer className="v2-footer">
      <div className="v2-footer-inner">
        <div className="v2-footer-brand">
          <strong>RadRepPilot</strong>
          <span>·</span>
          <span>{text('Educational tool · No patient identifiers · Verify with local protocol.')}</span>
        </div>
        <nav className="v2-footer-links" aria-label={text('Footer navigation')}>
          <Link to="/guides">{text('Visual Guides')}</Link>
          <Link to="/about">{text('About')}</Link>
          <Link to="/preferences">{text('Preferences')}</Link>
          <Link to="/disclaimer">{text('Disclaimer')}</Link>
          <Link to="/feedback">{text('Feedback')}</Link>
          <a href="mailto:radreppilot@gmail.com">radreppilot@gmail.com</a>
        </nav>
      </div>
    </footer>
  );
}
