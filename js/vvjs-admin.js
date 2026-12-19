/**
 * @file
 * Handles form field visibility toggles and opacity range display in Views UI.
 *
 * Filename:     vvjs-admin.js
 * Website:      https://www.flashwebcenter.com
 * Developer:    Alaa Haddad https://www.alaahaddad.com.
 *
 */

// phpcs:disable Drupal.NamingConventions.UpperCaseConstant
// phpcs:disable Generic.PHP.UpperCaseConstant
// phpcs:disable Squiz.WhiteSpace.OperatorSpacing

(function vvjsAdmin(Drupal, drupalSettings, once) {
  /**
   * Sync overlay opacity range input value to the displayed span (CSP-safe).
   */
  Drupal.behaviors.vvjsOpacityRange = {
    attach(context) {
      const rangeInputs = once(
        'vvjs-opacity-range',
        '[data-vvjs-opacity-range="true"]',
        context,
      );

      rangeInputs.forEach(function wireOpacityValue(input) {
        const valueEl =
          input.closest('.form-item')?.querySelector('.opacity-value') ||
          context.querySelector(
            drupalSettings.vvjs?.opacityValueSelector ||
              '#background-opacity-value',
          );
        if (!valueEl) {
          return;
        }
        const updateValue = function syncOpacityValue() {
          valueEl.textContent = input.value;
        };
        updateValue();
        input.addEventListener('input', updateValue);
      });
    },
  };

  /**
   * Toggle deep link identifier field visibility.
   */
  Drupal.behaviors.vvjsDeeplinkToggle = {
    attach(context, settings) {
      const toggleCheckbox = once(
        'vvjs-deeplink-toggle',
        '[data-vvjs-deeplink-toggle="true"]',
        context,
      );

      if (!toggleCheckbox.length) {
        return;
      }

      toggleCheckbox.forEach(function wireDeeplinkToggle(checkbox) {
        const wrapper = context.querySelector(
          '[data-vvjs-deeplink-field="true"]',
        );

        if (!wrapper) {
          return;
        }

        // Mark as processed to prevent duplicate handlers
        if (checkbox.hasAttribute('data-vvjs-processed')) {
          return;
        }
        checkbox.setAttribute('data-vvjs-processed', 'true');

        /**
         * Update field visibility and required state.
         * @param {boolean} isEnabled
         *   TRUE when the checkbox is checked, so the field shows and is required.
         */
        const updateVisibility = function setDeeplinkVisibility(isEnabled) {
          const input = wrapper.querySelector('input[type="text"]');

          if (isEnabled) {
            wrapper.classList.remove('hidden-element');
            wrapper.removeAttribute('aria-hidden');

            if (input) {
              input.removeAttribute('tabindex');
              input.setAttribute('required', 'required');
            }
          } else {
            wrapper.classList.add('hidden-element');
            wrapper.setAttribute('aria-hidden', 'true');

            if (input) {
              input.setAttribute('tabindex', '-1');
              input.removeAttribute('required');
            }
          }
        };

        // Set initial state
        updateVisibility(checkbox.checked);

        // Listen for changes
        checkbox.addEventListener('change', function onDeeplinkChange() {
          updateVisibility(this.checked);
        });
      });
    },
  };
})(Drupal, drupalSettings, once);
