// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
// Mock IntersectionObserver for jsdom tests (framer-motion uses it)
class IntersectionObserverMock {
	constructor() {}
	observe() {}
	disconnect() {}
	unobserve() {}
}

Object.defineProperty(window, 'IntersectionObserver', {
	writable: true,
	configurable: true,
	value: IntersectionObserverMock,
});

import '@testing-library/jest-dom';
