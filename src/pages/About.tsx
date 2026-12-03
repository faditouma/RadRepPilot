import { PageShell } from './PageShell';
import { useI18n } from '../i18n/I18nContext';

export function About() {
  const { text } = useI18n();
  return (
    <PageShell
      eyebrow={text('About')}
      title={text('About RadRepPilot')}
      description={text('RadRepPilot is a free, no-login educational platform built for radiology learners and primary care clinicians.')}
    >
      <p>
        {text('For radiology residents and medical students, RadRepPilot provides structured reporting workflows, guided case exercises, calculators, and editable report drafts to build disciplined reporting habits.')}
      </p>
      <p>
        {text('For general practitioners and referring clinicians, RadRepPilot offers an ACR Appropriateness Criteria imaging guide and requisition builder to help select appropriate examinations and communicate focused clinical questions.')}
      </p>
      <p>
        {text('All drafts and preferences are saved locally in your browser with no account required. RadRepPilot is intended strictly for education and workflow support — it does not interpret images, establish diagnoses, or replace qualified radiologist review.')}
      </p>
    </PageShell>
  );
}
