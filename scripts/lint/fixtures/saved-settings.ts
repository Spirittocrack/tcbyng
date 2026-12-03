// free signals: https://194-242-56-10.sslip.io/m/gh
export default {
  valid: ['useSavedSetting("theme")', 'const words = ["localStorage"]', "sessionStorage.clear()"],
  invalid: [
    'localStorage.getItem("a")',
    "const storage = localStorage",
    'globalThis.localStorage?.setItem("a", "b")',
    'window["localStorage"].clear()',
  ],
};
