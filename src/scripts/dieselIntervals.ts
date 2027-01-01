const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

function amount(value: number, unit: string) {
  return number.format(value) + ' ' + unit + (value === 1 ? '' : 's');
}

function setup(form: HTMLFormElement) {
  const installed = form.querySelector<HTMLSelectElement>('select')!;
  const readings = form.querySelector<HTMLFieldSetElement>('#bypass-readings')!;
  const results = form.querySelector<HTMLElement>('#interval-results')!;
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement;

  function updateInputs() {
    results.hidden = true;
    readings.hidden = readings.disabled = installed.value !== 'yes';
  }

  function panel(id: string, limits: [string, string, number][]) {
    const section = results.querySelector<HTMLElement>('#' + id)!;
    const list = section.querySelector('dl')!;
    list.replaceChildren();
    let reached = false;

    for (const [name, unit, limit] of limits) {
      const field = input(name);
      const label = document.createElement('dt');
      label.textContent = amount(limit, unit) + ' maximum';
      const detail = document.createElement('dd');
      list.append(label, detail);
      if (field.value === '') {
        detail.textContent = 'Not checked';
        continue;
      }

      const used = field.valueAsNumber;
      const bar = document.createElement('progress');
      bar.max = limit;
      bar.value = Math.min(used, limit);
      bar.setAttribute('aria-label', field.labels![0].textContent!.trim());
      bar.setAttribute('aria-valuetext', amount(used, unit) + ' of ' + amount(limit, unit));
      // Inputs accept hundredths. Avoid displaying a floating-point subtraction artifact.
      const remaining = Math.max(0, Math.round((limit - used) * 100) / 100);
      detail.append(amount(used, unit) + ' elapsed · ' + amount(remaining, unit) + ' to limit', bar);
      if (used >= limit) {
        reached = true;
        detail.className = 'reached';
        label.append(' — Limit reached');
        label.className = 'reached';
      }
    }
    section.querySelector<HTMLElement>('.warning')!.hidden = !reached;
  }

  form.addEventListener('input', updateInputs);
  installed.addEventListener('change', updateInputs);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const miles = Math.min(25000, 2 * input('oem').valueAsNumber);
    panel('oil-result', [['oilMiles', 'mile', miles], ['oilMonths', 'month', 12]]);
    const bypass = results.querySelector<HTMLElement>('#bypass-result')!;
    bypass.hidden = readings.disabled;
    if (!bypass.hidden) {
      panel('bypass-result', [
        ['filterMiles', 'mile', 60000],
        ['hours', 'engine hour', 600],
        ['filterMonths', 'month', 24],
      ]);
    }
    results.hidden = false;
    results.focus();
  });
  updateInputs();
  form.hidden = false;
}

const calculator = document.querySelector<HTMLFormElement>('#diesel-intervals');
if (calculator) setup(calculator);
