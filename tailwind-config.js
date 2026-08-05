tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        bgBase: '#0E0E10',
                        bgCard: '#17181C',
                        bgSec: '#23252B',
                        accentBlue: '#4DA3FF',
                        accentBlueHover: '#6DB7FF',
                        accentPurple: '#8B5CF6',
                        successGreen: '#00D68F',
                        premiumGold: '#FFD166',
                        textWhite: '#F8FAFC',
                        textSec: '#A6AAB5'
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Outfit', 'sans-serif'],
                    },
                    animation: {
                        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                        'spin-slow': 'spin 20s linear infinite',
                    }
                }
            }
        }
