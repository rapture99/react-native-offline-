import React, { createContext, useContext, useEffect, useState } from 'react'
import { useColorScheme } from 'react-native'
import { DefaultTheme, MD3DarkTheme, Provider as PaperProvider } from 'react-native-paper'

type ThemeType = 'light' | 'dark'

interface ThemeContextValue {
    theme: ThemeType
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: 'light',
    toggleTheme: () => { },
})

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const system = useColorScheme()
    const [theme, setTheme] = useState<ThemeType>('light')

    useEffect(() => {
        setTheme(system === 'dark' ? 'dark' : 'light')
    }, [system])

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
    }

    const themeToUse = theme === 'light' ? DefaultTheme : MD3DarkTheme

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <PaperProvider theme={themeToUse}>{children}</PaperProvider>
        </ThemeContext.Provider>
    )
}

export const useThemeContext = () => useContext(ThemeContext)
