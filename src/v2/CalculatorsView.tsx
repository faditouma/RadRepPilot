import { useEffect, useMemo, useState } from 'react';
import { publicCalculatorRegistry } from '../data/calculatorRegistry';
import type { CalculatorDefinition, CalculatorFieldDefinition, CalculatorValueMap } from '../radrep/types';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { useI18n } from '../i18n/I18nContext';
import { localizeCalculatorResult, translateCalculatorText } from './calculatorFrench';
import { AlertTriangleIcon, CalculatorIcon, CheckCircleIcon } from './V2Icons';

interface CalculatorsViewProps {
  initialHelperId?: string;
  onHelperOpened?: () => void;
  onSaveText: (title: string, sentence: string, structuredData?: unknown) => void;
}

function getDefaultValues(calc: CalculatorDefinition): CalculatorValueMap {
  return { ...(calc.defaultValues ?? {}) };
}

export function CalculatorsView({ initialHelperId, onHelperOpened, onSaveText }: CalculatorsViewProps) {
  const { clinicalText, language, text } = useI18n();
  const calcText = (value: string) => translateCalculatorText(value, language, clinicalText);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    () => initialHelperId || publicCalculatorRegistry[0]?.id || '',
  );
  const [valuesById, setValuesById] = useState<Record<string, CalculatorValueMap>>(() =>
    Object.fromEntries(publicCalculatorRegistry.map((calc) => [calc.id, getDefaultValues(calc)])),
  );
  const [editedSentences, setEditedSentences] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!initialHelperId) return;
    if (publicCalculatorRegistry.some((c) => c.id === initialHelperId)) {
      setSelectedId(initialHelperId);
      onHelperOpened?.();
    }
  }, [initialHelperId, onHelperOpened]);

  const filteredCalculators = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return publicCalculatorRegistry;
    return publicCalculatorRegistry.filter((calc) =>
      `${calc.name} ${calc.modality} ${calc.bodySystem} ${calc.description} ${translateCalculatorText(calc.name, language, clinicalText)} ${translateCalculatorText(calc.description, language, clinicalText)}`
        .toLowerCase()
        .includes(q),
    );
  }, [clinicalText, language, search]);

  const activeCalc = useMemo(
    () =>
      publicCalculatorRegistry.find((c) => c.id === selectedId) ??
      filteredCalculators[0] ??
      publicCalculatorRegistry[0],
    [filteredCalculators, selectedId],
  );

  if (!activeCalc) return null;

  const currentValues = valuesById[activeCalc.id] ?? getDefaultValues(activeCalc);
  const rawComputed = activeCalc.compute ? activeCalc.compute(currentValues) : null;
  const computed = localizeCalculatorResult(activeCalc, currentValues, rawComputed, language, clinicalText);
  const outputSentence = editedSentences[activeCalc.id] ?? computed?.sentence ?? '';

  function updateField(fieldId: string, nextValue: string | string[]) {
    setValuesById((prev) => ({
      ...prev,
      [activeCalc.id]: {
        ...(prev[activeCalc.id] ?? getDefaultValues(activeCalc)),
        [fieldId]: nextValue,
      },
    }));
    setEditedSentences((prev) => {
      if (!(activeCalc.id in prev)) return prev;
      const copy = { ...prev };
      delete copy[activeCalc.id];
      return copy;
    });
  }

  function toggleCheckboxOption(fieldId: string, optionValue: string) {
    const existing = Array.isArray(currentValues[fieldId]) ? (currentValues[fieldId] as string[]) : [];
    const next = existing.includes(optionValue)
      ? existing.filter((v) => v !== optionValue)
      : [...existing, optionValue];
    updateField(fieldId, next);
  }

  function resetActive() {
    setValuesById((prev) => ({
      ...prev,
      [activeCalc.id]: getDefaultValues(activeCalc),
    }));
    setEditedSentences((prev) => {
      const copy = { ...prev };
      delete copy[activeCalc.id];
      return copy;
    });
  }

  function renderField(field: CalculatorFieldDefinition) {
    if (field.type === 'lesion-tracker') {
      return (
        <div className="v2-calc-full" key={field.id}>
          <span className="v2-group-label">{calcText(field.label)}</span>
          <div className="v2-lesion-table">
            <div className="v2-lesion-row head">
              <span>{text('Target lesion')}</span>
              <span>{text('Baseline (mm)')}</span>
              <span>{text('Current (mm)')}</span>
            </div>
            {[1, 2, 3, 4, 5].map((num) => (
              <div className="v2-lesion-row" key={num}>
                <strong>#{num}</strong>
                <input
                  aria-label={`${text('Target lesion')} ${num} · ${text('Baseline (mm)')}`}
                  inputMode="decimal"
                  onChange={(e) => updateField(`lesion${num}Baseline`, e.target.value)}
                  placeholder="mm"
                  type="number"
                  value={String(currentValues[`lesion${num}Baseline`] ?? '')}
                />
                <input
                  aria-label={`${text('Target lesion')} ${num} · ${text('Current (mm)')}`}
                  inputMode="decimal"
                  onChange={(e) => updateField(`lesion${num}Current`, e.target.value)}
                  placeholder="mm"
                  type="number"
                  value={String(currentValues[`lesion${num}Current`] ?? '')}
                />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (field.type === 'checkbox-group') {
      const selected = Array.isArray(currentValues[field.id]) ? (currentValues[field.id] as string[]) : [];
      return (
        <div className="v2-calc-full" key={field.id}>
          <span className="v2-calc-label">{calcText(field.label)}</span>
          <div className="v2-calc-pill-grid">
            {(field.options ?? []).map((opt) => {
              const checked = selected.includes(opt.value);
              return (
                <button
                  aria-pressed={checked}
                  className={`v2-calc-toggle ${checked ? 'active' : ''}`}
                  key={opt.value}
                  onClick={() => toggleCheckboxOption(field.id, opt.value)}
                  type="button"
                >
                  <span className="v2-calc-box" aria-hidden="true">
                    {checked ? '✓' : ''}
                  </span>
                  <span>{calcText(opt.label)}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (field.type === 'select') {
      return (
        <label className="v2-calc-field" key={field.id}>
          <span>{calcText(field.label)}</span>
          <select
            onChange={(e) => updateField(field.id, e.target.value)}
            value={String(currentValues[field.id] ?? '')}
          >
            {(field.options ?? []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {calcText(opt.label)}
              </option>
            ))}
          </select>
        </label>
      );
    }

    return (
      <label className="v2-calc-field" key={field.id}>
        <span>{calcText(field.label)}</span>
        <input
          inputMode={field.type === 'number' ? 'decimal' : 'text'}
          onChange={(e) => updateField(field.id, e.target.value)}
          placeholder={field.placeholder ? calcText(field.placeholder) : undefined}
          type={field.type === 'number' ? 'number' : 'text'}
          value={String(currentValues[field.id] ?? '')}
        />
      </label>
    );
  }

  return (
    <div className="v2-selector-grid">
      <aside className="v2-rail" aria-label={text('Clinical Calculators')}>
        <div className="v2-search-bar" style={{ padding: '0.3rem 0.65rem' }}>
          <input
            aria-label={text('Search calculators')}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={text('Search ASPECTS, RV/LV, washout...')}
            style={{ fontSize: '0.86rem' }}
            type="search"
            value={search}
          />
        </div>

        <div className="v2-topic-list">
          {filteredCalculators.map((calc) => (
            <button
              className={`v2-topic-item ${activeCalc.id === calc.id ? 'active' : ''}`}
              key={calc.id}
              onClick={() => setSelectedId(calc.id)}
              type="button"
            >
              <strong>{calcText(calc.name)}</strong>
              <small>
                {calcText(calc.modality)} · {calcText(calc.bodySystem)}
              </small>
            </button>
          ))}
        </div>
      </aside>

      <section className="v2-card">
        <div className="v2-topic-header">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <CalculatorIcon size={18} />
            </span>
            <div>
              <span className="v2-group-label" style={{ marginBottom: 2 }}>
                {calcText(activeCalc.modality)} · {calcText(activeCalc.bodySystem)}
              </span>
              <h2>{calcText(activeCalc.name)}</h2>
            </div>
          </div>
          <button className="v2-disclosure-btn" onClick={resetActive} type="button">
            {text('Reset')}
          </button>
        </div>

        <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569' }}>{calcText(activeCalc.description)}</p>

        {activeCalc.applicabilityWarning ? (
          <div className="v2-not-indicated-box">
            <AlertTriangleIcon size={16} style={{ flexShrink: 0, marginTop: 2, color: '#b45309' }} />
            <span>{calcText(activeCalc.applicabilityWarning)}</span>
          </div>
        ) : null}

        <div className="v2-calc-grid">{activeCalc.fields.map((field) => renderField(field))}</div>

        {computed ? (
          <div className="v2-calc-result">
            <div className="v2-calc-result-top">
              <div>
                <span className="v2-group-label" style={{ marginBottom: 2 }}>
                  {text('Calculated result')}
                </span>
                <div className="v2-calc-summary">
                  <CheckCircleIcon size={18} style={{ color: '#15803d', flexShrink: 0 }} />
                  <strong>{computed.summary}</strong>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <CopyButton className="primary-button" label={text('Copy')} text={outputSentence} />
                <button
                  className="v2-disclosure-btn"
                  onClick={() =>
                    onSaveText(calcText(activeCalc.name), outputSentence, {
                      calculatorId: activeCalc.id,
                      values: currentValues,
                    })
                  }
                  type="button"
                >
                  {text('Save Draft')}
                </button>
              </div>
            </div>

            {computed.warning ? (
              <div className="v2-calc-warn">
                <AlertTriangleIcon size={15} style={{ flexShrink: 0 }} />
                <span>{computed.warning}</span>
              </div>
            ) : null}

            <label className="v2-calc-field">
              <span>{text('Report-ready sentence')}</span>
              <textarea
                className="v2-req-textarea"
                onChange={(e) =>
                  setEditedSentences((prev) => ({
                    ...prev,
                    [activeCalc.id]: e.target.value,
                  }))
                }
                rows={3}
                value={outputSentence}
              />
            </label>
          </div>
        ) : null}
      </section>
    </div>
  );
}
