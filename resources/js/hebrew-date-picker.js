import { DateInput, DatePicker, formatValue, resolveLang, resolveLocale } from '@simplix-systems/hebrew-date-picker'

/**
 * Filament Alpine component for the Hebrew date picker: connects the core library
 * to the entangled Livewire state. Typing, pasting, formatting and the popup all
 * live in the core (`DateInput.attach` drives Filament's own input).
 *
 * `state` is the Livewire property:
 *   - single mode: an ISO string "YYYY-MM-DD" (or "...THH:mm" with time), or null
 *   - range mode:  an object { start, end }, or null
 *
 * A changed configuration (including `disabled`) re-creates the component — see
 * the wire:key in the Blade view.
 */
export default function hebrewDatePicker({ state, config, isDisabled }) {
    return {
        state,
        // Kept out of Alpine's reactivity: a plain object with its own DOM.
        getView: () => null,
        themeObserver: null,

        init() {
            const view = config.inline ? this.mountInline() : this.attachField()
            this.getView = () => view
            this.$watch('state', () => view.setValue(this.currentValue()))
        },

        destroy() {
            this.themeObserver?.disconnect()
            this.getView()?.destroy()
        },

        options() {
            return {
                ...config,
                disabled: isDisabled,
                value: this.currentValue(),
                onSelect: (result) => {
                    this.state =
                        'iso' in result
                            ? result.iso || null
                            : result.start || result.end
                              ? { start: result.start, end: result.end }
                              : null
                },
            }
        },

        mountInline() {
            const view = new DatePicker(this.options()).mount(this.$refs.host)
            // Dark mode changes the accent color, so its text color is picked again.
            this.themeObserver = new MutationObserver(() => view.refreshContrast())
            this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
            return view
        },

        attachField() {
            const { box, input, trigger, clear, popup } = this.$refs
            return new DateInput({
                ...this.options(),
                // In a modal the popup has to be inside its focus trap, in an element
                // that Livewire doesn't touch. Elsewhere it goes in the page itself.
                appendTo: this.$root.closest('[aria-modal="true"], dialog') ? popup : undefined,
            }).attach({ anchor: box, input, trigger, clear })
        },

        /** The state as a plain value (Livewire hands out reactive proxies). */
        currentValue() {
            if (!this.state) return null
            if (config.mode !== 'range') return String(this.state)
            const { start, end } = this.state
            return start || end ? { start: start || '', end: end || '' } : null
        },

        hasValue() {
            return this.currentValue() !== null
        },

        /** The value in the OTHER calendar — the optional hint next to the label. */
        altHint() {
            return formatValue(this.currentValue(), {
                calendar: config.displayCalendar === 'gregorian' ? 'hebrew' : 'gregorian',
                precision: config.precision,
                locale: resolveLocale(resolveLang(config.lang, this.$root), config.locale),
            })
        },
    }
}
