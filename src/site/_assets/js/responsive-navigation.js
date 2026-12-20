/**
 * On mobile, show the main navigation when the user presses the menu button.
 */
document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById("toggle-navigation");
    const nav = document.getElementById("mobile-navigation");
    if (!button || !nav) return;

    const setOpen = (open) => {
        nav.classList.toggle("hidden", !open);
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        button.querySelector('[data-icon="open"]')?.classList.toggle("hidden", open);
        button.querySelector('[data-icon="close"]')?.classList.toggle("hidden", !open);
    };

    button.addEventListener("click", () => {
        setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
            setOpen(false);
            button.focus();
        }
    });
});
