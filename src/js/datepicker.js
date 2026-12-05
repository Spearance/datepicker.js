const Keys = Object.freeze({
  ESCAPE: 'Escape',
  ARROW_DOWN: 'ArrowDown',
  ENTER: 'Enter',
});

const Events = Object.freeze({
  CLICK: 'click',
  KEYDOWN: 'keydown',
  INPUT: 'input',
  BEFORE_INPUT: 'beforeinput',
  BLUR: 'blur',
  CHANGE: 'change',
  FOCUS: 'focus',
  SCROLL: 'scroll',
  RESIZE: 'resize',
  RESET: 'reset',
});

const Attrs = Object.freeze({
  TYPE: 'type',
  NAME: 'name',
  ID: 'id',
  FORM: 'form',
  DISABLED: 'disabled',
  READONLY: 'readonly',
  TABINDEX: 'tabindex',
  AUTOCOMPLETE: 'autocomplete',
  ROLE: 'role',
  DATA_DATE: 'data-date',
  DATA_UI_DATE: 'data-ui-date',
});

const Arias = Object.freeze({
  LABEL: 'aria-label',
  EXPANDED: 'aria-expanded',
  CONTROLS: 'aria-controls',
  SELECTED: 'aria-selected',
  HIDDEN: 'aria-hidden',
  MODAL: 'aria-modal',
});

const Types = Object.freeze({
  TEXT: 'text',
  HIDDEN: 'hidden',
  BUTTON: 'button',
  DELETE_BACKWARD: 'deleteContentBackward',
});

const Roles = Object.freeze({
  DIALOG: 'dialog',
  GRID: 'grid',
});

const Classes = Object.freeze({
  WRAPPER: 'ui-date-wrapper',
  INPUT: 'ui-date',
  INPUT_INITIALIZED: 'ui-date--initialized',
  INPUT_PICKER_ONLY: 'ui-date--picker-only',
  INPUT_INVALID: 'ui-date--invalid',
  TRIGGER: 'ui-date-trigger',
  CALENDAR: 'ui-date-calendar',
  FOCUS_TRAP: 'ui-date-focus-trap',
  HEADER: 'ui-date-header',
  TITLE: 'ui-date-title',
  NAV: 'ui-date-nav',
  NAV_PREV: 'ui-date-nav--prev',
  NAV_NEXT: 'ui-date-nav--next',
  MONTH: 'ui-date-month',
  YEAR: 'ui-date-year',
  WEEKDAYS: 'ui-date-weekdays',
  WEEKEND: 'ui-date-weekend',
  DAYS: 'ui-date-days',
  DAY: 'ui-date-day',
  DAY_EMPTY: 'ui-date-day--empty',
  IS_OPEN: 'is-open',
  IS_SELECTED: 'is-selected',
  IS_TODAY: 'is-today',
  IS_DISABLED: 'is-disabled',
  IS_READONLY: 'is-readonly',
  IS_PICKER_ONLY: 'is-picker-only',
});

const Selectors = Object.freeze({
  UNINITIALIZED_INPUTS: 'input.ui-date:not(.ui-date--initialized)',
  FIRST_ENABLED_DAY: 'button:not([disabled])',
  FOCUSABLE: 'button:not([disabled]), select',
  DAY: `.${Classes.DAY}`,
  NAV_PREV: `.${Classes.NAV_PREV}`,
  NAV_NEXT: `.${Classes.NAV_NEXT}`,
});

const Patterns = Object.freeze({
  RELATIVE_DATE: /^([+-])(\d+)$/,
  DISPLAY_DATE: /^(\d{2})\.(\d{2})\.(\d{4})$/,
  ISO_DATE: /^(\d{4})-(\d{2})-(\d{2})$/,
  NON_DIGIT_OR_DOT: /[^\d.]/g,
});

const Format = Object.freeze({
  DISPLAY_LENGTH: 10,
  DOT_AFTER_DAY: 2,
  DOT_AFTER_MONTH: 5,
  PAD_LENGTH: 2,
  PAD_CHAR: '0',
});

const Sign = Object.freeze({
  PLUS: '+',
  MINUS: '-',
});

const WEEKDAY_INDEX = Object.freeze({
  SUNDAY: 0,
  SATURDAY: 6,
});

const UI = Object.freeze({
  CALENDAR_MIN_WIDTH: 280,
  CALENDAR_FALLBACK_HEIGHT: 320,
  VIEWPORT_GAP: 8,
  CALENDAR_OFFSET: 4,
  YEAR_RANGE_PADDING: 50,
  DAYS_IN_WEEK: 7,
  RANDOM_ID_SLICE_START: 2,
  RANDOM_ID_SLICE_END: 8,
  Z_INDEX_FALLBACK: 9999,
  OVERFLOW_VISIBLE: 'visible',
  ID_PREFIX: 'ui-date',
  ID_CALENDAR_SUFFIX: 'calendar',
});

const Langs = Object.freeze({
  ru: Object.freeze({
    months: [
      'Январь','Февраль','Март','Апрель','Май','Июнь',
      'Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'
    ],
    monthsGenitive: [
      'января','февраля','марта','апреля','мая','июня',
      'июля','августа','сентября','октября','ноября','декабря'
    ],
    weekdaysShort: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],
    firstDayOfWeek: 1,
    texts: Object.freeze({
      triggerLabel: 'Открыть календарь',
      calendarLabel: 'Выбор даты',
      monthLabel: 'Месяц',
      yearLabel: 'Год',
      navPrevLabel: 'Предыдущий месяц',
      navNextLabel: 'Следующий месяц',
      prevChar: '‹',
      nextChar: '›',
    }),
  }),
  en: Object.freeze({
    months: [
      'January','February','March','April','May','June',
      'July','August','September','October','November','December'
    ],
    monthsGenitive: [
      'January','February','March','April','May','June',
      'July','August','September','October','November','December'
    ],
    weekdaysShort: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
    firstDayOfWeek: 0,
    texts: Object.freeze({
      triggerLabel: 'Open calendar',
      calendarLabel: 'Select date',
      monthLabel: 'Month',
      yearLabel: 'Year',
      navPrevLabel: 'Previous month',
      navNextLabel: 'Next month',
      prevChar: '‹',
      nextChar: '›',
    }),
  }),
});

const DEFAULT_LOCALE_KEY = 'ru';
const ERROR_INVALID_INPUT = 'DatePicker: ожидается HTMLInputElement';

const CALENDAR_ICON_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>';

const DEFAULT_CONFIG = {
  showMonth: true,
  showYear: true,
  allowManualInput: true,
  minDate: null,
  maxDate: null,
  defaultDate: null,
  onChange: null,
  onDateChange: null,
  locale: 'ru-RU',
  firstDayOfWeek: null,
};

export default class DatePicker {
  #input;
  #wrapper;
  #calendar = null;
  #calendarId;
  #triggerBtn;
  #hiddenInput;
  #config;
  #lang;
  #currentView;
  #selectedDate;
  #isOpen = false;
  #isDestroyed = false;
  #justOpened = false;
  #today;
  #minDateObj = null;
  #maxDateObj = null;
  #monthSelect;
  #observer;
  #yearSelect;
  #dayGrid;
  #focusTrapFirst = null;
  #focusTrapLast = null;
  #onDocClickBound;
  #onDocKeyBound;
  #onRepositionBound;
  #lastFiredISO = null;
  #clippingAncestors = [];
  #onBeforeInputBound = null;
  #form = null;
  #onFormResetBound = null;

  static #instances = new Set();
  static #cleanupObserver = null;
  static #cleanupScheduled = false;

  constructor(inputElement, userConfig = {}) {
    if (!(inputElement instanceof HTMLInputElement)) {
      throw new TypeError(ERROR_INVALID_INPUT);
    }

    this.#input = inputElement;
    this.#config = { ...DEFAULT_CONFIG, ...userConfig };
    this.#lang = DatePicker.#resolveLang(this.#config.locale);
    if (this.#config.firstDayOfWeek == null) {
      this.#config.firstDayOfWeek = this.#lang.firstDayOfWeek;
    }
    this.#today = this.#stripTime(new Date());
    this.#currentView = new Date(this.#today);
    this.#selectedDate = null;
    this.#calendarId = this.#genId(UI.ID_CALENDAR_SUFFIX);

    this.#parseMinMaxDates();
    this.#init();
    DatePicker.#instances.add(this);
    DatePicker.#ensureCleanupObserver();
  }

  get hiddenInput() { return this.#hiddenInput; }

  open() {
    if (this.#isDestroyed) return;
    if (!this.#input.isConnected) { this.destroy(); return; }
    if (this.#input.disabled) return;
    if (this.#input.readOnly) return;
    if (this.#isOpen) return;

    this.#isOpen = true;
    this.#justOpened = true;

    this.#mountCalendar();
    this.#calendar.hidden = false;
    this.#renderCalendar();
    this.#positionCalendar();
    this.#calendar.classList.add(Classes.IS_OPEN);
    this.#triggerBtn.setAttribute(Arias.EXPANDED, 'true');

    this.#cacheClippingAncestors();
    this.#bindDocEvents();
    this.#focusFirstDay();

    setTimeout(() => { this.#justOpened = false; }, 0);
  }

  close() {
    if (!this.#isOpen) return;
    this.#isOpen = false;
    this.#calendar.classList.remove(Classes.IS_OPEN);
    this.#calendar.hidden = true;
    this.#triggerBtn.setAttribute(Arias.EXPANDED, 'false');
    this.#unbindDocEvents();
    this.#unmountCalendar();
    this.#clippingAncestors = [];
  }

  toggle() { this.#isOpen ? this.close() : this.open(); }

  getValue() { return this.#hiddenInput ? this.#hiddenInput.value : ''; }

  getDate() { return this.#selectedDate ? new Date(this.#selectedDate) : null; }

  setDate(date) {
    if (this.#isDestroyed) return;
    const d = this.#normalizeDate(date);
    if (!d) { this.#clear(); return; }
    if (this.#isOutOfRange(d)) return;
    this.#selectedDate = d;
    this.#syncInputs();
    this.#currentView = new Date(d);
    if (this.#isOpen) this.#renderCalendar();
  }

  destroy() {
    if (this.#isDestroyed) return;
    this.#isDestroyed = true;

    this.close();
    this.#observer?.disconnect();

    if (this.#onBeforeInputBound) {
      this.#input.removeEventListener(Events.BEFORE_INPUT, this.#onBeforeInputBound);
      this.#onBeforeInputBound = null;
    }

    if (this.#form && this.#onFormResetBound) {
      this.#form.removeEventListener(Events.RESET, this.#onFormResetBound);
      this.#onFormResetBound = null;
      this.#form = null;
    }

    if (this.#calendar) {
      this.#calendar.remove();
      this.#calendar = null;
    }
    this.#focusTrapFirst = null;
    this.#focusTrapLast = null;

    if (this.#wrapper) {
      if (this.#wrapper.isConnected && this.#wrapper.parentNode) {
        this.#wrapper.parentNode.insertBefore(this.#input, this.#wrapper);
      }
      this.#wrapper.remove();
    }

    this.#input.classList.remove(Classes.INPUT_INITIALIZED, Classes.INPUT_PICKER_ONLY);
    this.#input.removeAttribute(Attrs.DATA_UI_DATE);
    DatePicker.#instances.delete(this);

    if (DatePicker.#instances.size === 0 && DatePicker.#cleanupObserver) {
      DatePicker.#cleanupObserver.disconnect();
      DatePicker.#cleanupObserver = null;
    }
  }

  #init() {
    if (this.#input.classList.contains(Classes.INPUT_INITIALIZED)) return;

    this.#input.classList.add(Classes.INPUT_INITIALIZED);
    this.#input.setAttribute(Attrs.DATA_UI_DATE, '');
    this.#input.setAttribute(Attrs.AUTOCOMPLETE, 'off');

    this.#buildDOM();
    this.#parseInitialValue();

    if (!this.#config.allowManualInput) {
      this.#input.classList.add(Classes.INPUT_PICKER_ONLY);
      this.#input.style.caretColor = 'transparent';
      this.#onBeforeInputBound = (e) => e.preventDefault();
      this.#input.addEventListener(Events.BEFORE_INPUT, this.#onBeforeInputBound);
    }

    this.#bindEvents();
  }

  #buildDOM() {
    this.#wrapper = document.createElement('div');
    this.#wrapper.className = Classes.WRAPPER;

    this.#hiddenInput = document.createElement('input');
    this.#hiddenInput.type = Types.HIDDEN;
    this.#hiddenInput.name = this.#input.name;
    this.#input.removeAttribute(Attrs.NAME);

    if (this.#input.hasAttribute(Attrs.FORM)) {
      this.#hiddenInput.setAttribute(Attrs.FORM, this.#input.getAttribute(Attrs.FORM));
    }

    this.#triggerBtn = document.createElement('button');
    this.#triggerBtn.type = Types.BUTTON;
    this.#triggerBtn.className = Classes.TRIGGER;
    this.#triggerBtn.setAttribute(Arias.LABEL, this.#lang.texts.triggerLabel);
    this.#triggerBtn.setAttribute(Arias.EXPANDED, 'false');
    this.#triggerBtn.setAttribute(Arias.CONTROLS, this.#calendarId);
    this.#triggerBtn.setAttribute(Attrs.TABINDEX, '-1');
    this.#triggerBtn.innerHTML = CALENDAR_ICON_SVG;

    this.#input.parentNode.insertBefore(this.#wrapper, this.#input);
    this.#wrapper.append(this.#input, this.#hiddenInput, this.#triggerBtn);
  }

  #ensureCalendar() {
    if (this.#calendar) return;

    this.#calendar = document.createElement('div');
    this.#calendar.id = this.#calendarId;
    this.#calendar.className = Classes.CALENDAR;
    this.#calendar.setAttribute(Attrs.ROLE, Roles.DIALOG);
    this.#calendar.setAttribute(Arias.MODAL, 'true');
    this.#calendar.setAttribute(Arias.LABEL, this.#lang.texts.calendarLabel);
    this.#calendar.hidden = true;

    this.#calendar.addEventListener(Events.CLICK, (e) => this.#onCalendarClick(e));
    this.#calendar.addEventListener(Events.CHANGE, (e) => this.#onCalendarChange(e));

    this.#focusTrapFirst = document.createElement('span');
    this.#focusTrapFirst.tabIndex = 0;
    this.#focusTrapFirst.className = Classes.FOCUS_TRAP;
    this.#focusTrapFirst.setAttribute(Arias.HIDDEN, 'true');
    this.#focusTrapFirst.addEventListener(Events.FOCUS, () => this.#focusLastFocusable());

    this.#focusTrapLast = document.createElement('span');
    this.#focusTrapLast.tabIndex = 0;
    this.#focusTrapLast.className = Classes.FOCUS_TRAP;
    this.#focusTrapLast.setAttribute(Arias.HIDDEN, 'true');
    this.#focusTrapLast.addEventListener(Events.FOCUS, () => this.#focusFirstDay());
  }

  #mountCalendar() {
    this.#ensureCalendar();
    if (!this.#calendar.isConnected) {
      document.body.appendChild(this.#calendar);
    }
  }

  #unmountCalendar() {
    if (this.#calendar?.isConnected) {
      this.#calendar.remove();
    }
  }

  #parseMinMaxDates() {
    this.#minDateObj = this.#resolveDateOption(this.#config.minDate);
    this.#maxDateObj = this.#resolveDateOption(this.#config.maxDate);
  }

  #resolveDateOption(val) {
    if (val instanceof Date) return this.#stripTime(val);
    if (typeof val !== 'string') return null;

    const trimmed = val.trim();
    const m = trimmed.match(Patterns.RELATIVE_DATE);
    if (m) {
      const d = new Date(this.#today);
      const sign = m[1] === Sign.PLUS ? 1 : -1;
      d.setDate(d.getDate() + sign * parseInt(m[2], 10));
      return this.#stripTime(d);
    }

    const parsed = this.#parseDateString(trimmed);
    return parsed ? this.#stripTime(parsed) : null;
  }

  #parseInitialValue() {
    const val = this.#input.value.trim();
    if (val) {
      const d = this.#parseDisplayDate(val);
      if (d && !this.#isOutOfRange(d)) {
        this.#selectedDate = d;
        this.#currentView = new Date(d);
        this.#syncInputs(false);
      } else {
        this.#input.value = '';
      }
    } else if (this.#config.defaultDate) {
      const d = this.#normalizeDate(this.#config.defaultDate);
      if (d && !this.#isOutOfRange(d)) {
        this.#selectedDate = d;
        this.#currentView = new Date(d);
        this.#syncInputs(false);
      }
    }
  }

  #renderCalendar() {
    const year = this.#currentView.getFullYear();
    const month = this.#currentView.getMonth();

    const header = this.#buildHeader(year, month);
    const weekdays = this.#buildWeekdays();
    const days = this.#buildDays(year, month);

    this.#calendar.innerHTML = '';
    this.#calendar.append(this.#focusTrapFirst, header, weekdays, days, this.#focusTrapLast);
  }

  #buildHeader(year, month) {
    const header = document.createElement('div');
    header.className = Classes.HEADER;

    const prevBtn = document.createElement('button');
    prevBtn.type = Types.BUTTON;
    prevBtn.className = `${Classes.NAV} ${Classes.NAV_PREV}`;
    prevBtn.setAttribute(Arias.LABEL, this.#lang.texts.navPrevLabel);
    prevBtn.innerHTML = this.#lang.texts.prevChar;
    prevBtn.disabled = this.#isPrevDisabled(year, month);

    const nextBtn = document.createElement('button');
    nextBtn.type = Types.BUTTON;
    nextBtn.className = `${Classes.NAV} ${Classes.NAV_NEXT}`;
    nextBtn.setAttribute(Arias.LABEL, this.#lang.texts.navNextLabel);
    nextBtn.innerHTML = this.#lang.texts.nextChar;
    nextBtn.disabled = this.#isNextDisabled(year, month);

    this.#monthSelect = document.createElement('select');
    this.#monthSelect.className = Classes.MONTH;
    this.#monthSelect.setAttribute(Arias.LABEL, this.#lang.texts.monthLabel);
    this.#lang.months.forEach((name, i) => {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = name;
      if (i === month) opt.selected = true;
      this.#monthSelect.appendChild(opt);
    });
    if (!this.#config.showMonth) this.#monthSelect.style.display = 'none';

    this.#yearSelect = document.createElement('select');
    this.#yearSelect.className = Classes.YEAR;
    this.#yearSelect.setAttribute(Arias.LABEL, this.#lang.texts.yearLabel);
    const yearRange = this.#getYearRange();
    for (let y = yearRange.min; y <= yearRange.max; y++) {
      const opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      if (y === year) opt.selected = true;
      this.#yearSelect.appendChild(opt);
    }
    if (!this.#config.showYear) this.#yearSelect.style.display = 'none';

    const title = document.createElement('div');
    title.className = Classes.TITLE;
    title.append(this.#monthSelect, this.#yearSelect);

    header.append(prevBtn, title, nextBtn);
    return header;
  }

  #buildWeekdays() {
    const row = document.createElement('div');
    row.className = Classes.WEEKDAYS;
    const order = this.#getWeekdayOrder();
    order.forEach(i => {
      const cell = document.createElement('span');
      cell.textContent = this.#lang.weekdaysShort[i];
      const isWeekend = i === WEEKDAY_INDEX.SUNDAY || i === WEEKDAY_INDEX.SATURDAY;
      cell.className = isWeekend ? Classes.WEEKEND : '';
      row.appendChild(cell);
    });
    return row;
  }

  #buildDays(year, month) {
    this.#dayGrid = document.createElement('div');
    this.#dayGrid.className = Classes.DAYS;
    this.#dayGrid.setAttribute(Attrs.ROLE, Roles.GRID);

    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let startOffset = firstDayOfMonth.getDay() - this.#config.firstDayOfWeek;
    if (startOffset < 0) startOffset += UI.DAYS_IN_WEEK;

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement('span');
      empty.className = `${Classes.DAY} ${Classes.DAY_EMPTY}`;
      empty.setAttribute(Arias.HIDDEN, 'true');
      this.#dayGrid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const btn = document.createElement('button');
      btn.type = Types.BUTTON;
      btn.className = Classes.DAY;
      btn.textContent = day;
      btn.setAttribute(Attrs.DATA_DATE, this.#formatISO(date));

      const isSelected = this.#selectedDate && this.#isSameDay(date, this.#selectedDate);
      const isToday = this.#isSameDay(date, this.#today);
      const isDisabled = this.#isOutOfRange(date);

      if (isSelected) {
        btn.classList.add(Classes.IS_SELECTED);
        btn.setAttribute(Arias.SELECTED, 'true');
      }
      if (isToday) btn.classList.add(Classes.IS_TODAY);
      if (isDisabled) {
        btn.classList.add(Classes.IS_DISABLED);
        btn.disabled = true;
      }

      const label = `${day} ${this.#lang.monthsGenitive[month]} ${year}`;
      btn.setAttribute(Arias.LABEL, label);

      this.#dayGrid.appendChild(btn);
    }

    return this.#dayGrid;
  }

  #onCalendarClick(e) {
    const dayBtn = e.target.closest(Selectors.DAY);
    if (dayBtn?.hasAttribute(Attrs.DATA_DATE) && !dayBtn.disabled) {
      const date = this.#parseDateString(dayBtn.getAttribute(Attrs.DATA_DATE));
      if (date) this.#selectDate(date);
      return;
    }

    if (e.target.closest(Selectors.NAV_PREV)) { this.#shiftMonth(-1); return; }
    if (e.target.closest(Selectors.NAV_NEXT)) { this.#shiftMonth(1); return; }
  }

  #onCalendarChange(e) {
    if (e.target === this.#monthSelect) {
      this.#currentView.setMonth(parseInt(e.target.value, 10));
      this.#renderCalendar();
      this.#positionCalendar();
      this.#focusFirstDay();
    } else if (e.target === this.#yearSelect) {
      this.#currentView.setFullYear(parseInt(e.target.value, 10));
      this.#renderCalendar();
      this.#positionCalendar();
      this.#focusFirstDay();
    }
  }

  #fireOnDateChange(date) {
    if (typeof this.#config.onDateChange !== 'function') return;
    if (!date) return;
    const iso = this.#formatISO(date);
    if (this.#lastFiredISO === iso) return;
    this.#lastFiredISO = iso;
    this.#config.onDateChange(iso, new Date(date), this.#hiddenInput);
  }

  #selectDate(date) {
    this.#selectedDate = new Date(date);
    this.#syncInputs(false);
    this.#fireOnDateChange(this.#selectedDate);
    this.close();
    this.#input.focus();
    if (typeof this.#config.onChange === 'function') {
      this.#config.onChange(this.#hiddenInput.value, new Date(this.#selectedDate));
    }
  }

  #clear() {
    this.#selectedDate = null;
    this.#input.value = '';
    this.#hiddenInput.value = '';
    this.#lastFiredISO = null;
  }

  #syncInputs(fire = true) {
    if (!this.#selectedDate) return;
    this.#input.value = this.#formatDisplay(this.#selectedDate);
    this.#hiddenInput.value = this.#formatISO(this.#selectedDate);
    if (fire && typeof this.#config.onChange === 'function') {
      this.#config.onChange(this.#hiddenInput.value, new Date(this.#selectedDate));
    }
  }

  #shiftMonth(delta) {
    this.#currentView.setMonth(this.#currentView.getMonth() + delta);
    this.#renderCalendar();
    this.#positionCalendar();
    this.#focusFirstDay();
  }

  #isPrevDisabled(year, month) {
    if (!this.#minDateObj) return false;
    const test = new Date(year, month - 1, 1);
    const lastDayPrev = new Date(test.getFullYear(), test.getMonth() + 1, 0);
    return lastDayPrev < this.#minDateObj;
  }

  #isNextDisabled(year, month) {
    if (!this.#maxDateObj) return false;
    const test = new Date(year, month + 1, 1);
    return test > this.#maxDateObj;
  }

  #getYearRange() {
    const current = this.#currentView.getFullYear();
    let min = current - UI.YEAR_RANGE_PADDING;
    let max = current + UI.YEAR_RANGE_PADDING;
    if (this.#minDateObj) min = Math.max(min, this.#minDateObj.getFullYear());
    if (this.#maxDateObj) max = Math.min(max, this.#maxDateObj.getFullYear());
    return { min, max };
  }

  #isOutOfRange(date) {
    if (this.#minDateObj && date < this.#minDateObj) return true;
    if (this.#maxDateObj && date > this.#maxDateObj) return true;
    return false;
  }

  #isSameDay(a, b) {
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
  }

  #stripTime(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  #normalizeDate(val) {
    if (val instanceof Date) return this.#stripTime(val);
    if (typeof val === 'string') return this.#parseDisplayDate(val) || this.#parseDateString(val);
    return null;
  }

  #parseDisplayDate(str) {
    const m = str.match(Patterns.DISPLAY_DATE);
    if (!m) return null;
    const day = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const year = parseInt(m[3], 10);
    const d = new Date(year, month - 1, day);
    if (
      d.getFullYear() !== year ||
      d.getMonth() !== month - 1 ||
      d.getDate() !== day
    ) return null;
    return this.#stripTime(d);
  }

  #parseDateString(str) {
    const m = str.match(Patterns.ISO_DATE);
    if (!m) return null;
    const year = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const day = parseInt(m[3], 10);
    const d = new Date(year, month - 1, day);
    if (
      d.getFullYear() !== year ||
      d.getMonth() !== month - 1 ||
      d.getDate() !== day
    ) return null;
    return this.#stripTime(d);
  }

  #formatDisplay(d) {
    const dd = String(d.getDate()).padStart(Format.PAD_LENGTH, Format.PAD_CHAR);
    const mm = String(d.getMonth() + 1).padStart(Format.PAD_LENGTH, Format.PAD_CHAR);
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  #formatISO(d) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(Format.PAD_LENGTH, Format.PAD_CHAR);
    const dd = String(d.getDate()).padStart(Format.PAD_LENGTH, Format.PAD_CHAR);
    return `${yyyy}-${mm}-${dd}`;
  }

  #getWeekdayOrder() {
    const order = [];
    for (let i = 0; i < UI.DAYS_IN_WEEK; i++) {
      order.push((this.#config.firstDayOfWeek + i) % UI.DAYS_IN_WEEK);
    }
    return order;
  }

  #bindEvents() {
    this.#triggerBtn.addEventListener(Events.CLICK, (e) => {
      e.preventDefault();
      this.toggle();
    });

    this.#input.addEventListener(Events.KEYDOWN, (e) => this.#onInputKey(e));

    if (this.#config.allowManualInput) {
      this.#input.addEventListener(Events.INPUT, (e) => this.#onManualInput(e));
      this.#input.addEventListener(Events.BLUR, () => this.#onBlur());
    } else {
      this.#input.addEventListener(Events.CLICK, () => this.open());
    }

    this.#observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === Attrs.DISABLED) {
          this.#wrapper.classList.toggle(Classes.IS_DISABLED, this.#input.disabled);
          if (this.#input.disabled) this.close();
        }
        if (m.attributeName === Attrs.READONLY) {
          this.#wrapper.classList.toggle(Classes.IS_READONLY, this.#input.readOnly);
          if (this.#input.readOnly) this.close();
        }
      }
    });
    this.#observer.observe(this.#input, { attributes: true });

    this.#wrapper.classList.toggle(Classes.IS_DISABLED, this.#input.disabled);
    this.#wrapper.classList.toggle(Classes.IS_READONLY, this.#input.readOnly);
    this.#wrapper.classList.toggle(Classes.IS_PICKER_ONLY, !this.#config.allowManualInput);

    this.#form = this.#hiddenInput.form;
    if (this.#form) {
      this.#onFormResetBound = (e) => {
        if (e.defaultPrevented) return;
        queueMicrotask(() => {
          if (this.#isDestroyed) return;
          this.#syncFromFormReset();
        });
      };
      this.#form.addEventListener(Events.RESET, this.#onFormResetBound);
    }
  }

  #onManualInput(e) {
    let val = e.target.value.replace(Patterns.NON_DIGIT_OR_DOT, '');
    if (val.length === Format.DOT_AFTER_DAY || val.length === Format.DOT_AFTER_MONTH) {
      if (e.inputType !== Types.DELETE_BACKWARD && !val.endsWith('.')) {
        val += '.';
      }
    }
    if (val.length > Format.DISPLAY_LENGTH) val = val.slice(0, Format.DISPLAY_LENGTH);
    e.target.value = val;

    const d = this.#parseDisplayDate(val);
    const isValid = d && !this.#isOutOfRange(d);

    if (isValid) {
      this.#selectedDate = d;
      this.#hiddenInput.value = this.#formatISO(d);
      this.#currentView = new Date(d);
      this.#input.classList.remove(Classes.INPUT_INVALID);
      if (val.length === Format.DISPLAY_LENGTH) {
        this.#fireOnDateChange(d);
      }
    } else {
      this.#selectedDate = null;
      this.#hiddenInput.value = '';
      this.#lastFiredISO = null;
      if (val.length === Format.DISPLAY_LENGTH) {
        this.#input.classList.add(Classes.INPUT_INVALID);
      } else {
        this.#input.classList.remove(Classes.INPUT_INVALID);
      }
    }
  }

  #onBlur() {
    if (this.#selectedDate) {
      this.#input.value = this.#formatDisplay(this.#selectedDate);
      this.#input.classList.remove(Classes.INPUT_INVALID);
      this.#fireOnDateChange(this.#selectedDate);
      return;
    }

    if (this.#input.value !== '') {
      this.#input.value = '';
      this.#input.classList.remove(Classes.INPUT_INVALID);
    }
  }

  #onInputKey(e) {
    if (e.key === Keys.ESCAPE) {
      if (this.#isOpen) this.close();
      return;
    }

    if (e.key === Keys.ARROW_DOWN && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (!this.#isOpen && !this.#input.readOnly && !this.#input.disabled) {
        e.preventDefault();
        this.open();
      }
      return;
    }

    if (!this.#config.allowManualInput) return;

    if (e.key === Keys.ENTER) {
      const d = this.#parseDisplayDate(this.#input.value);
      if (d && !this.#isOutOfRange(d)) this.#selectDate(d);
    }
  }

  #bindDocEvents() {
    this.#onDocClickBound = (e) => {
      if (this.#justOpened) return;
      const path = e.composedPath();
      if (path.includes(this.#wrapper) || path.includes(this.#calendar)) return;
      this.close();
    };
    this.#onDocKeyBound = (e) => {
      if (e.key !== Keys.ESCAPE || !this.#isOpen) return;
      this.close();
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    this.#onRepositionBound = () => {
      if (!this.#isOpen || this.#justOpened) return;
      if (!this.#isInputInView()) { this.close(); return; }
      this.#positionCalendar();
    };

    document.addEventListener(Events.CLICK, this.#onDocClickBound);
    document.addEventListener(Events.KEYDOWN, this.#onDocKeyBound, true);
    window.addEventListener(Events.SCROLL, this.#onRepositionBound, true);
    window.addEventListener(Events.RESIZE, this.#onRepositionBound);
  }

  #unbindDocEvents() {
    if (this.#onDocClickBound) document.removeEventListener(Events.CLICK, this.#onDocClickBound);
    if (this.#onDocKeyBound) document.removeEventListener(Events.KEYDOWN, this.#onDocKeyBound, true);
    if (this.#onRepositionBound) {
      window.removeEventListener(Events.SCROLL, this.#onRepositionBound, true);
      window.removeEventListener(Events.RESIZE, this.#onRepositionBound);
    }
  }

  #cacheClippingAncestors() {
    this.#clippingAncestors = [];
    let el = this.#wrapper.parentElement;
    while (el && el !== document.documentElement) {
      const style = getComputedStyle(el);
      const clipsX = style.overflowX !== UI.OVERFLOW_VISIBLE;
      const clipsY = style.overflowY !== UI.OVERFLOW_VISIBLE;
      if (clipsX || clipsY) {
        this.#clippingAncestors.push({ el, clipsX, clipsY });
      }
      el = el.parentElement;
    }
  }

  #isInputInView() {
    if (!this.#wrapper?.isConnected) return false;
    const rect = this.#wrapper.getBoundingClientRect();

    if (rect.bottom <= 0 || rect.top >= window.innerHeight ||
        rect.right <= 0 || rect.left >= window.innerWidth) {
      return false;
    }

    for (const { el, clipsX, clipsY } of this.#clippingAncestors) {
      if (!el.isConnected) return false;
      const box = el.getBoundingClientRect();
      if (clipsY && (rect.bottom <= box.top || rect.top >= box.bottom)) return false;
      if (clipsX && (rect.right <= box.left || rect.left >= box.right)) return false;
    }

    return true;
  }

  #focusFirstDay() {
    const btn = this.#dayGrid?.querySelector(Selectors.FIRST_ENABLED_DAY);
    if (btn) btn.focus();
  }

  #focusLastFocusable() {
    if (!this.#calendar) return;
    const buttons = this.#calendar.querySelectorAll(Selectors.FOCUSABLE);
    const last = buttons[buttons.length - 1];
    if (last) last.focus();
  }

  #positionCalendar() {
    const rect = this.#wrapper.getBoundingClientRect();
    const calWidth = Math.max(this.#wrapper.offsetWidth, UI.CALENDAR_MIN_WIDTH);
    const calHeight = this.#calendar.offsetHeight || UI.CALENDAR_FALLBACK_HEIGHT;

    let left = rect.left;
    const maxLeft = window.innerWidth - calWidth - UI.VIEWPORT_GAP;
    if (left > maxLeft) left = Math.max(UI.VIEWPORT_GAP, maxLeft);

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    let top;
    if (spaceBelow < calHeight + UI.VIEWPORT_GAP && spaceAbove > spaceBelow) {
      top = rect.top - calHeight - UI.CALENDAR_OFFSET;
      if (top < UI.VIEWPORT_GAP) top = UI.VIEWPORT_GAP;
    } else {
      top = rect.bottom + UI.CALENDAR_OFFSET;
    }

    this.#calendar.style.width = `${calWidth}px`;
    this.#calendar.style.left = `${left}px`;
    this.#calendar.style.top = `${top}px`;
    this.#calendar.style.bottom = 'auto';
    this.#calendar.style.marginTop = '0';
    this.#calendar.style.marginBottom = '0';
  }

  #syncFromFormReset() {
    const val = this.#input.value.trim();
    const d = val ? this.#parseDisplayDate(val) : null;

    this.#lastFiredISO = null;
    this.#input.classList.remove(Classes.INPUT_INVALID);

    if (d && !this.#isOutOfRange(d)) {
      this.#selectedDate = d;
      this.#currentView = new Date(d);
      this.#hiddenInput.value = this.#formatISO(d);
    } else {
      this.#selectedDate = null;
      this.#hiddenInput.value = '';
      if (val) this.#input.value = '';
    }

    this.close();
  }

  #genId(suffix) {
    const random = Math.random()
      .toString(36)
      .slice(UI.RANDOM_ID_SLICE_START, UI.RANDOM_ID_SLICE_END);
    return `${UI.ID_PREFIX}-${random}-${suffix}`;
  }

  static #resolveLang(locale) {
    const key = (locale || DEFAULT_LOCALE_KEY).toLowerCase().split('-')[0];
    return Langs[key] || Langs[DEFAULT_LOCALE_KEY];
  }

  static isAnyOpen() {
    for (const inst of DatePicker.#instances) {
      if (inst.#isOpen) return true;
    }
    return false;
  }

  static #ensureCleanupObserver() {
    if (DatePicker.#cleanupObserver) return;
    DatePicker.#cleanupObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.removedNodes.length > 0) {
          DatePicker.#scheduleCleanup();
          return;
        }
      }
    });
    DatePicker.#cleanupObserver.observe(document.body, { childList: true, subtree: true });
  }

  static #scheduleCleanup() {
    if (DatePicker.#cleanupScheduled) return;
    DatePicker.#cleanupScheduled = true;

    queueMicrotask(() => {
      DatePicker.#cleanupScheduled = false;

      for (const instance of Array.from(DatePicker.#instances)) {
        if (!instance.#input.isConnected) instance.destroy();
      }

      if (DatePicker.#instances.size === 0 && DatePicker.#cleanupObserver) {
        DatePicker.#cleanupObserver.disconnect();
        DatePicker.#cleanupObserver = null;
      }
    });
  }

  static initAll(userConfig = {}) {
    const inputs = document.querySelectorAll(Selectors.UNINITIALIZED_INPUTS);
    inputs.forEach(input => {
      for (const inst of DatePicker.#instances) {
        if (inst.#input === input) return;
      }
      new DatePicker(input, userConfig);
    });
  }

  static destroyAll() {
    Array.from(DatePicker.#instances).forEach(i => i.destroy());
  }
}
