export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
export const isPhone = (v: string) => /^\+?[\d\s()-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15
/** Today as YYYY-MM-DD in the visitor's time zone. */
export const today = () => new Date().toLocaleDateString('en-CA')
