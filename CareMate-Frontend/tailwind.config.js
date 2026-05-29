/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 50:'#eff8ff',100:'#dbeffe',200:'#bfe3fd',300:'#93d1fc',400:'#60b5f8',500:'#3b96f4',600:'#2477e9',700:'#1c62d6',800:'#1d50ad',900:'#1e4589',950:'#162b53' },
        teal:    { 50:'#f0fdfa',100:'#ccfbf1',200:'#99f6e4',300:'#5eead4',400:'#2dd4bf',500:'#14b8a6',600:'#0d9488',700:'#0f766e',800:'#115e59',900:'#134e4a' },
        success: { 50:'#f0fdf4',100:'#dcfce7',200:'#bbf7d0',500:'#22c55e',600:'#16a34a',700:'#15803d' },
        warning: { 50:'#fffbeb',100:'#fef3c7',500:'#f59e0b',600:'#d97706',700:'#b45309' },
        danger:  { 50:'#fef2f2',100:'#fee2e2',500:'#ef4444',600:'#dc2626',700:'#b91c1c' },
        neutral: { 50:'#f8fafc',100:'#f1f5f9',200:'#e2e8f0',300:'#cbd5e1',400:'#94a3b8',500:'#64748b',600:'#475569',700:'#334155',800:'#1e293b',900:'#0f172a' },
        coral:   { 50:'#fff5f5',500:'#f97066',600:'#f04438' },
        violet:  { 50:'#f5f3ff',500:'#8b5cf6',600:'#7c3aed' },
        amber:   { 50:'#fffbeb',500:'#f59e0b',600:'#d97706' },
        rose:    { 50:'#fff1f2',500:'#f43f5e',600:'#e11d48' },
      },
      fontFamily: {
        sans:    ['"Plus Jakarta Sans"','Roboto','Helvetica Neue','Arial','sans-serif'],
        body:    ['Roboto','Helvetica Neue','Arial','sans-serif'],
        display: ['"Plus Jakarta Sans"','sans-serif'],
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.06)',
        'card-md': '0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)',
        'card-lg': '0 10px 25px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.07)',
        'glow-blue': '0 0 20px rgba(36,119,233,0.3)',
        'glow-teal': '0 0 20px rgba(20,184,166,0.3)',
        'inner-white': 'inset 0 2px 4px rgba(255,255,255,0.6)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'float':      'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp:   { from:{opacity:0,transform:'translateY(20px)'}, to:{opacity:1,transform:'translateY(0)'} },
        fadeIn:     { from:{opacity:0}, to:{opacity:1} },
        'pulse-soft': { '0%,100%':{transform:'scale(1)'},'50%':{transform:'scale(1.02)'} },
        float:      { '0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-10px)'} },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-mesh': 'radial-gradient(at 40% 20%, hsla(210,100%,74%,0.2) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(172,100%,70%,0.15) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(220,100%,80%,0.1) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
