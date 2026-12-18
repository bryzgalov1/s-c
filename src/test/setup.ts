import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import 'fake-indexeddb/auto';

// Vitest запущен без globals, поэтому RTL не чистит DOM сам — чистим вручную.
afterEach(() => {
	cleanup();
});

// jsdom не реализует objectURL — детерминированные заглушки для тестов
// гидрации и стора. В конкретных тестах поверх ставятся спаи.
URL.createObjectURL = () => `blob:mock-${crypto.randomUUID()}`;
URL.revokeObjectURL = () => {
	// заглушка: вызовы revoke проверяются спаями в тестах
};
