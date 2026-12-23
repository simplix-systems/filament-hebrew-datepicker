@php
    use Filament\Support\Facades\FilamentAsset;
    use Illuminate\Support\Js;

    $statePath = $getStatePath();
    $config = $getConfig();
    $isInline = $isInline();
    $isIconOnly = $config['iconOnly'] ?? false;
    $isDisabled = $isDisabled();
    $labels = $getPickerLabels();
@endphp

{{-- x-data wraps the whole field wrapper so the native Filament hint (rendered
     after the label) is inside this Alpine component's scope.
     The key holds the configuration: when a reactive option changes it (say, a
     minDate() closure, or disabled()), Livewire replaces the element and the picker
     starts over with the new options. --}}
<div
    wire:key="{{ $getLivewireKey() }}.hebrew-date-picker.{{ md5(serialize([$config, $isDisabled])) }}"
    x-load
    x-load-src="{{ FilamentAsset::getAlpineComponentSrc('hebrew-date-picker', 'simplix-systems/filament-hebrew-datepicker') }}"
    x-data="hebrewDatePicker({
        state: $wire.{{ $applyStateBindingModifiers("\$entangle('{$statePath}')") }},
        config: {{ Js::from($config) }},
        isDisabled: {{ Js::from($isDisabled) }},
    })"
    class="fi-hebrew-date-picker"
>
    <x-dynamic-component
        :component="$getFieldWrapperView()"
        :field="$field"
    >
        @if ($isInline)
            {{-- Inline calendar --}}
            <div wire:ignore x-ref="host" class="fi-hdp-inline"></div>
        @elseif ($isIconOnly)
            {{-- Icon-only trigger: just a calendar button, no text field. --}}
            <div wire:ignore x-ref="box" class="fi-hdp-box fi-hdp-box-icon">
                <button
                    type="button"
                    id="{{ $getId() }}"
                    x-ref="trigger"
                    class="fi-hdp-icon-btn"
                    @disabled($isDisabled)
                >
                    <x-filament::icon icon="heroicon-m-calendar-days" class="fi-hdp-icon" />
                </button>
            </div>
        @else
            {{-- Popup, opened from a Filament-styled input. The wrapper itself is
                 updated by Livewire (error / disabled state); everything the picker
                 writes to is under wire:ignore. --}}
            <div x-ref="box" class="fi-hdp-box">
                <x-filament::input.wrapper
                    :disabled="$isDisabled"
                    :valid="! $errors->has($statePath)"
                >
                    <x-slot name="prefix">
                        <button
                            type="button"
                            wire:ignore
                            x-ref="trigger"
                            class="fi-hdp-trigger"
                            tabindex="-1"
                            aria-label="{{ $labels['openPicker'] }}"
                            @disabled($isDisabled)
                        >
                            <x-filament::icon icon="heroicon-m-calendar-days" class="fi-hdp-icon" />
                        </button>
                    </x-slot>

                    <x-filament::input
                        type="text"
                        wire:ignore
                        x-ref="input"
                        :id="$getId()"
                        :placeholder="$getPlaceholder()"
                        :disabled="$isDisabled"
                        class="fi-hdp-input"
                    />
                </x-filament::input.wrapper>

                {{-- The clear ✕ is a plain borderless overlay (no Filament suffix divider). --}}
                <button
                    type="button"
                    wire:ignore
                    x-ref="clear"
                    class="fi-hdp-clear"
                    tabindex="-1"
                    title="{{ $labels['clear'] }}"
                >
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 8.586 4.707 3.293 3.293 4.707 8.586 10l-5.293 5.293 1.414 1.414L10 11.414l5.293 5.293 1.414-1.414L11.414 10l5.293-5.293-1.414-1.414L10 8.586Z" clip-rule="evenodd" /></svg>
                </button>
            </div>
        @endif

        @unless ($isInline)
            <div wire:ignore x-ref="popup"></div>
        @endunless
    </x-dynamic-component>
</div>
