(() => {
    "use strict";

    const POPUP_ID = "customizer-popup";

    function openPopup() {
        createPopup();
        const popup = document.getElementById(POPUP_ID);
        if (!popup) return;

        requestAnimationFrame(() => {
            popup.classList.add("visible");
        });

        const firstInput = popup.querySelector("#customizer-first-name");
        if (firstInput) {
            firstInput.focus();
        }
    }

    // Expose globalement pour que content.js puisse l'appeler
    window.openCustomizerPopup = openPopup;

    function closePopup() {
        const popup = document.getElementById(POPUP_ID);
        if (!popup) return;

        popup.classList.remove("visible");

        setTimeout(() => {
            popup.remove();
        }, 150);

        document.removeEventListener("keydown", handleEscape);
    }

    function handleEscape(event) {
        if (event.key === "Escape") {
            closePopup();
        }
    }

    function createPopup() {
        if (document.getElementById(POPUP_ID)) return;

        const core = window.CustomizerCore;
        if (!core) {
            console.warn("[Customizer] Core introuvable.");
            return;
        }

        const data = core.getAccountData();
        if (!data) {
            console.warn("[Customizer] #active-account introuvable.");
            return;
        }

        const settings = core.getSettings();
        const currentFirstName = core.getFirstName(data);
        const currentLastName = core.getLastName(data);
        const currentImage = core.getImageURL(data);
        const currentSchool = core.getSchool(data);
        const currentClass = core.getClassName(data);

        const overlay = document.createElement("div");
        overlay.id = POPUP_ID;

        overlay.innerHTML = `
            <div
                class="customizer-popup-box"
                role="dialog"
                aria-modal="true"
                aria-labelledby="customizer-popup-title"
            >
                <button
                    class="customizer-popup-close"
                    type="button"
                    aria-label="Fermer"
                >
                    ×
                </button>

                <h2 id="customizer-popup-title">
                    Customizer
                </h2>

                <div class="customizer-account">
                    <div class="customizer-account-header">
                        <div class="customizer-profile-container">
                            <img
                                class="customizer-profile-picture"
                                src="${core.escapeHTML(currentImage)}"
                                alt="Photo de profil"
                            >
                        </div>
                        <div class="customizer-account-info">
                            <span class="customizer-school-name">
                                ${core.escapeHTML(currentSchool)}
                            </span>
                            <span class="customizer-name">
                                <span
                                    class="customizer-first-name-preview"
                                >
                                    ${core.escapeHTML(currentFirstName)}
                                </span>
                                <span
                                    class="customizer-last-name-preview"
                                    style="${settings.hideLastName ? "display:none;" : ""}"
                                >
                                    ${core.escapeHTML(currentLastName)}
                                </span>
                            </span>
                            <span class="customizer-class">
                                ${core.escapeHTML(currentClass)}
                            </span>
                        </div>
                    </div>
                </div>

                <div class="customizer-divider"></div>

                <div class="customizer-field">
                    <label for="customizer-school">Établissement</label>
                    <input
                        id="customizer-school"
                        type="text"
                        value="${core.escapeHTML(currentSchool)}"
                        placeholder="${core.escapeHTML(data.school)}"
                        autocomplete="off"
                    >
                </div>

                <div class="customizer-field">
                    <label for="customizer-class">Classe</label>
                    <input
                        id="customizer-class"
                        type="text"
                        value="${core.escapeHTML(currentClass)}"
                        placeholder="${core.escapeHTML(data.className)}"
                        autocomplete="off"
                    >
                </div>

                <div class="customizer-field">
                    <label for="customizer-first-name">Prénom</label>
                    <input
                        id="customizer-first-name"
                        type="text"
                        value="${core.escapeHTML(currentFirstName)}"
                        placeholder="${core.escapeHTML(data.firstName)}"
                        autocomplete="off"
                    >
                </div>

                <div class="customizer-field">
                    <label for="customizer-last-name">Nom</label>
                    <input
                        id="customizer-last-name"
                        type="text"
                        value="${core.escapeHTML(currentLastName)}"
                        placeholder="${core.escapeHTML(data.lastName)}"
                        autocomplete="off"
                    >
                </div>

                <label class="customizer-checkbox">
                    <input
                        id="customizer-hide-last-name"
                        type="checkbox"
                        ${settings.hideLastName ? "checked" : ""}
                    >
                    <span>Masquer le nom</span>
                </label>

                <div class="customizer-field">
                    <label for="customizer-image-url">Image de profil (Lien URL)</label>
                    <input
                        id="customizer-image-url"
                        type="url"
                        value="${core.escapeHTML(settings.imageURL && !settings.imageURL.startsWith('data:') ? settings.imageURL : '')}"
                        placeholder="https://exemple.com/image.jpg"
                        autocomplete="off"
                    >
                </div>

                <div class="customizer-field">
                    <label for="customizer-image-file">Ou importer une image depuis l'appareil</label>
                    <input
                        id="customizer-image-file"
                        type="file"
                        accept="image/*"
                    >
                    <small>Choisis un fichier ou saisis un lien URL. Laisse vide pour l'originale.</small>
                </div>

                <div class="customizer-actions">
                    <button
                        type="button"
                        id="customizer-reset"
                        class="customizer-button secondary"
                    >
                        Réinitialiser
                    </button>
                    <button
                        type="button"
                        id="customizer-save"
                        class="customizer-button primary"
                    >
                        Enregistrer
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        const closeButton = overlay.querySelector(".customizer-popup-close");
        closeButton.addEventListener("click", closePopup);

        overlay.addEventListener("click", (event) => {
            if (event.target === overlay) {
                closePopup();
            }
        });

        document.addEventListener("keydown", handleEscape);

        const schoolInput = overlay.querySelector("#customizer-school");
        const classInput = overlay.querySelector("#customizer-class");
        const firstNameInput = overlay.querySelector("#customizer-first-name");
        const lastNameInput = overlay.querySelector("#customizer-last-name");
        const hideLastNameInput = overlay.querySelector("#customizer-hide-last-name");
        const imageURLInput = overlay.querySelector("#customizer-image-url");
        const imageFileInput = overlay.querySelector("#customizer-image-file");

        const schoolPreview = overlay.querySelector(".customizer-school-name");
        const classPreview = overlay.querySelector(".customizer-class");
        const firstNamePreview = overlay.querySelector(".customizer-first-name-preview");
        const lastNamePreview = overlay.querySelector(".customizer-last-name-preview");
        const imagePreview = overlay.querySelector(".customizer-profile-picture");

        schoolInput.addEventListener("input", () => {
            if (schoolPreview) schoolPreview.textContent = schoolInput.value;
        });

        classInput.addEventListener("input", () => {
            if (classPreview) classPreview.textContent = classInput.value;
        });

        firstNameInput.addEventListener("input", () => {
            firstNamePreview.textContent = firstNameInput.value;
        });

        lastNameInput.addEventListener("input", () => {
            lastNamePreview.textContent = lastNameInput.value;
        });

        hideLastNameInput.addEventListener("change", () => {
            lastNamePreview.style.display = hideLastNameInput.checked ? "none" : "";
        });

        let tempImageSource = settings.imageURL || "";

        imageURLInput.addEventListener("input", () => {
            const url = imageURLInput.value.trim();
            if (url) {
                tempImageSource = url;
                imagePreview.src = url;
                imageFileInput.value = "";
            } else {
                tempImageSource = data.profilePicture ? data.profilePicture.src : "";
                imagePreview.src = tempImageSource;
            }
        });

        imageFileInput.addEventListener("change", (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    tempImageSource = e.target.result;
                    imagePreview.src = tempImageSource;
                    imageURLInput.value = "";
                };
                reader.readAsDataURL(file);
            }
        });

        imagePreview.addEventListener("error", () => {
            imagePreview.classList.add("image-error");
        });

        imagePreview.addEventListener("load", () => {
            imagePreview.classList.remove("image-error");
        });

        const saveButton = overlay.querySelector("#customizer-save");
        saveButton.addEventListener("click", () => {
            let currentSettings = core.getSettings();
            currentSettings.school = schoolInput.value.trim();
            currentSettings.className = classInput.value.trim();
            currentSettings.firstName = firstNameInput.value.trim();
            currentSettings.lastName = lastNameInput.value.trim();
            currentSettings.hideLastName = hideLastNameInput.checked;
            currentSettings.imageURL = tempImageSource;

            core.setSettings(currentSettings);
            core.saveSettings();
            core.applySettings();
            closePopup();

            console.log("[Customizer] Réglages enregistrés.");
        });

        const resetButton = overlay.querySelector("#customizer-reset");
        resetButton.addEventListener("click", () => {
            const freshSettings = {
                firstName: null,
                lastName: null,
                hideLastName: false,
                school: null,
                className: null,
                imageURL: null
            };
            core.setSettings(freshSettings);
            core.saveSettings();
            location.reload();
        });
    }
})();