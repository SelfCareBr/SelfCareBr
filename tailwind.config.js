/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
  theme: {
    colors: {
      primary: 'rgb(var(--color-primary) / <alpha-value>)',
      main: 'rgb(var(--color-main) / <alpha-value>)',
      stroke: 'rgb(var(--color-stroke) / <alpha-value>)',
      warning: 'rgb(var(--color-warning) / <alpha-value>)',
      success: 'rgb(var(--color-success) / <alpha-value>)',
      alert: 'rgb(var(--color-alert) / <alpha-value>)',
      background: 'rgb(var(--color-background) / <alpha-value>)',
      shape: 'rgb(var(--color-shape) / <alpha-value>)',
      title: 'rgb(var(--color-title) / <alpha-value>)',
      text: 'rgb(var(--color-text) / <alpha-value>)',
      'text-light': 'rgb(var(--color-text-light) / <alpha-value>)',
      transparent: 'transparent',
      current: 'currentColor',
      black: 'rgb(var(--color-black) / <alpha-value>)',
      white: 'rgb(var(--color-white) / <alpha-value>)',
      'dark-gray': 'rgb(var(--color-dark-gray) / <alpha-value>)',
      'light-gray': 'rgb(var(--color-light-gray) / <alpha-value>)',
      'alert-success': 'rgb(var(--color-alert-success) / <alpha-value>)',
      'alert-success-shape': 'rgb(var(--color-alert-success-shape) / <alpha-value>)',
      'alert-success-dark': 'rgb(var(--color-alert-success-dark) / <alpha-value>)',
      'alert-error': 'rgb(var(--color-alert-error) / <alpha-value>)',
      'alert-error-shape': 'rgb(var(--color-alert-error-shape) / <alpha-value>)',
      'alert-error-dark': 'rgb(var(--color-alert-error-dark) / <alpha-value>)',
      'alert-warning': 'rgb(var(--color-alert-warning) / <alpha-value>)',
      'alert-warning-shape': 'rgb(var(--color-alert-warning-shape) / <alpha-value>)',
      'alert-warning-dark': 'rgb(var(--color-warning-dark) / <alpha-value>)',
      'alert-info': 'rgb(var(--color-alert-info) / <alpha-value>)',
      'alert-info-shape': 'rgb(var(--color-alert-info-shape) / <alpha-value>)',
      'alert-info-dark': 'rgb(var(--color-alert-info-dark) / <alpha-value>)',
      'gradient-blue': 'rgb(var(--color-gradient-blue) / <alpha-value>)',
      'gradient-purple': 'rgb(var(--color-gradient-purple) / <alpha-value>)',
      'gradient-pink': 'rgb(var(--color-gradient-pink) / <alpha-value>)',
      'gradient-yellow': 'rgb(var(--color-gradient-yellow) / <alpha-value>)',
    },
    fontFamily: {
      sans: ['Inter', ...defaultTheme.fontFamily.sans],
      serif: ['Sora', ...defaultTheme.fontFamily.serif],
    },
    extend: {
      animation: {
        'fade-in': 'fade-in 100ms ease-in',
        'collapse-in': 'collapse-in 100ms ease-out',
        'collapse-out': 'collapse-out 100ms ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'collapse-in': {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        'collapse-out': {
          '0%': { transform: 'scale(1)', opacity: 1 },
          '100%': { transform: 'scale(0.95)', opacity: 0 },
        },
      },
    },
  },
  plugins: [require('@headlessui/tailwindcss')],
}
