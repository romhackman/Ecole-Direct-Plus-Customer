(() => {
    "use strict";

    const CUSTOMIZER_ID = "customizer";
    const STORAGE_KEY = "ecole-directe-customizer";

    let settings = loadSettings();

    // Passer les méthodes et variables nécessaires au fichier popup.js
    window.CustomizerCore = {
        getSettings: () => settings,
        setSettings: (newSettings) => { settings = newSettings; },
        loadSettings,
        saveSettings,
        escapeHTML,
        getAccountData,
        getFirstName,
        getLastName,
        getSchool,
        getClassName,
        getImageURL,
        applySettings
    };

    function loadSettings() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) {
                return {
                    firstName: null,
                    lastName: null,
                    hideLastName: false,
                    school: null,
                    className: null,
                    imageURL: null
                };
            }
            return {
                firstName: null,
                lastName: null,
                hideLastName: false,
                imageURL: null,
                ...JSON.parse(saved)
            };
        } catch (error) {
            console.warn("[Customizer] Impossible de charger les réglages.", error);
            return {
                firstName: null,
                lastName: null,
                hideLastName: false,
                imageURL: null
            };
        }
    }

    function saveSettings() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (error) {
            console.warn("[Customizer] Impossible de sauvegarder les réglages.", error);
        }
    }

    function escapeHTML(value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function getAccountData() {
        const activeAccounts = document.querySelectorAll("#active-account");
        if (!activeAccounts.length) return null;

        const activeAccount = activeAccounts[0];
        const profilePicture = activeAccount.querySelector(".profile-picture");
        const schoolName = activeAccount.querySelector(".school-name");
        const firstName = activeAccount.querySelector(".first-name");
        const lastName = activeAccount.querySelector(".last-name");
        const className = activeAccount.querySelector(".class");

        return {
            activeAccount,
            profilePicture,
            school: schoolName ? schoolName.textContent.trim() : "",
            firstName: firstName ? firstName.textContent.trim() : "",
            lastName: lastName ? lastName.textContent.trim() : "",
            className: className ? className.textContent.trim() : ""
        };
    }

    function getFirstName(data) {
        if (settings.firstName !== null && settings.firstName !== undefined) {
            return settings.firstName;
        }
        return data.firstName;
    }

    function getLastName(data) {
        if (settings.lastName !== null && settings.lastName !== undefined) {
            return settings.lastName;
        }
        return data.lastName;
    }

    function getSchool(data) {
        if (settings.school !== null && settings.school !== undefined) {
            return settings.school;
        }
        return data.school;
    }

    function getClassName(data) {
        if (settings.className !== null && settings.className !== undefined) {
            return settings.className;
        }
        return data.className;
    }

    function getImageURL(data) {
        if (settings.imageURL && settings.imageURL.trim() !== "") {
            return settings.imageURL.trim();
        }
        if (data.profilePicture) {
            return data.profilePicture.src;
        }
        return "";
    }

    function applySettings() {
        const activeAccounts = document.querySelectorAll("#active-account");
        if (!activeAccounts.length) return;

        observer.disconnect();

        try {
            activeAccounts.forEach(activeAccount => {
                const firstNameElement = activeAccount.querySelector(".first-name");
                if (firstNameElement) {
                    const target = settings.firstName !== null ? settings.firstName : firstNameElement.textContent.trim();
                    if (firstNameElement.textContent !== target) {
                        firstNameElement.textContent = target;
                    }
                }

                const lastNameElement = activeAccount.querySelector(".last-name");
                if (lastNameElement) {
                    const target = settings.lastName !== null ? settings.lastName : lastNameElement.textContent.trim();
                    if (lastNameElement.textContent !== target) {
                        lastNameElement.textContent = target;
                    }
                    const targetDisplay = settings.hideLastName ? "none" : "";
                    if (lastNameElement.style.display !== targetDisplay) {
                        lastNameElement.style.display = targetDisplay;
                    }
                }

                const schoolElement = activeAccount.querySelector(".school-name");
                if (schoolElement) {
                    const target = settings.school !== null ? settings.school : schoolElement.textContent.trim();
                    if (schoolElement.textContent !== target) {
                        schoolElement.textContent = target;
                    }
                }

                const classElement = activeAccount.querySelector(".class");
                if (classElement) {
                    const target = settings.className !== null ? settings.className : classElement.textContent.trim();
                    if (classElement.textContent !== target) {
                        classElement.textContent = target;
                    }
                }

                const imageURL = getImageURL({ profilePicture: activeAccount.querySelector(".profile-picture") });
                const profilePicture = activeAccount.querySelector(".profile-picture");
                if (profilePicture && imageURL && profilePicture.src !== imageURL) {
                    profilePicture.src = imageURL;
                }
            });
        } finally {
            observer.observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        }
    }

    function createCustomizer() {
        const optionsWrapper = document.querySelector("#options-wrapper");
        if (!optionsWrapper) return;

        const animationWrapper = optionsWrapper.querySelector(".animation-wrapper");
        if (!animationWrapper) return;

        const optionsContainer = animationWrapper.querySelector(".options-container");
        if (!optionsContainer) return;

        const links = optionsContainer.querySelector(".links");
        if (!links) return;

        if (links.querySelector(`#${CUSTOMIZER_ID}`)) return;

        const customizer = document.createElement("a");
        customizer.id = CUSTOMIZER_ID;
        customizer.href = "#";
        customizer.tabIndex = 0;

        customizer.innerHTML = `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 35 35"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M17.5 4L20.9 12.1L29.5 12.8L23 18.4L25 27L17.5 22.5L10 27L12 18.4L5.5 12.8L14.1 12.1L17.5 4Z"
                    class="extension-icon-path"
                    stroke-width="2"
                    stroke-linejoin="round"
                ></path>
            </svg>
            <span class="link-text">
                Customizer
            </span>
        `;

        customizer.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (typeof window.openCustomizerPopup === "function") {
                window.openCustomizerPopup();
            }
        });

        customizer.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (typeof window.openCustomizerPopup === "function") {
                    window.openCustomizerPopup();
                }
            }
        });

        links.appendChild(customizer);
        console.log("[Customizer] Bouton ajouté avec succès.");
    }

    const observer = new MutationObserver(() => {
        createCustomizer();
        applySettings();
    });

    createCustomizer();
    applySettings();

    observer.observe(
        document.documentElement,
        {
            childList: true,
            subtree: true
        }
    );

    let resizeTimeout;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            createCustomizer();
            applySettings();
        }, 150);
    });

    [100, 300, 600, 1000, 2000, 4000].forEach(delay => {
        setTimeout(() => {
            createCustomizer();
            applySettings();
        }, delay);
    });
})();