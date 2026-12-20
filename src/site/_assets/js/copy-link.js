/**
 * "Copy link" share button: copies the canonical URL of the current page.
 */
document.addEventListener('DOMContentLoaded', function () {
    for (const button of document.querySelectorAll('[data-copy-link]')) {
        const label = button.querySelector('[data-copy-label]');

        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(button.dataset.copyLink);
            } catch {
                return;
            }

            button.classList.add('text-accent-strong');
            if (label) label.textContent = 'Link copied';
            setTimeout(() => {
                button.classList.remove('text-accent-strong');
                if (label) label.textContent = 'Copy link';
            }, 2000);
        });
    }
});
