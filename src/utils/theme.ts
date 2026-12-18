/**
 *  - data-theme на <html>
 *  - localStorage для сохранения выбора
 *  - prefers-color-scheme как фоллбэк при первом посещении
 *  - Переключение: dark ↔ light
 */
(function () {
    'use strict';

    const THEMES = ['dark', 'light'];
    const STORAGE_KEY = 's-c--theme';

    const getStorageTheme = () => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored && THEMES.includes(stored)) {
            return stored;
        }
        return false;
    };

    const setStorageTheme = (theme: string) => {
        localStorage.setItem(STORAGE_KEY, theme);
    };

    const getPrefersColorScheme = () => {
        if (window.matchMedia) {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                return 'dark';
            }
            if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                return 'light';
            }
        }
        return false;
    };

    function setDocumentTheme(theme: string) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    // Обработка изменений системной темы (live)
    function watchSystemTheme() {
        if (!window.matchMedia) {
            return;
        }

        const mq = window.matchMedia('(prefers-color-scheme: dark)');

        const handler = function () {
            const storageTheme = getStorageTheme();
            if (storageTheme) {
                return;
            }
            // Меняем тему автоматически ТОЛЬКО если пользователь ещё не выбрал вручную
            const theme = mq.matches ? 'dark' : 'light';
            setDocumentTheme(theme);
        };

        mq.addEventListener('change', handler);
    }

    // Применяем тему сразу при выполнении модуля — без вспышки неправильной темы
    function applyInitialTheme() {
        const storageTheme = getStorageTheme();
        if (storageTheme) {
            setDocumentTheme(storageTheme);
            return;
        }
        const prefersColorScheme = getPrefersColorScheme();
        setDocumentTheme(prefersColorScheme || 'light');
    }

	// TODO
    // Кнопки монтирует React позже, поэтому клики вешаем делегированием на document
    function bindThemeButtons() {
        document.addEventListener('click', (event) => {
            const target = event.target as Element;
            const button = target.closest('#themeSetLight, #themeSetDark');
            if (!button) {
                return;
            }
            const theme = button.id === 'themeSetDark' ? 'dark' : 'light';
            setDocumentTheme(theme);
            setStorageTheme(theme);
        });
    }

    applyInitialTheme();
    bindThemeButtons();
    watchSystemTheme();
})();
