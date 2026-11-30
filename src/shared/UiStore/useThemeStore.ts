import { create } from 'zustand'

export type ThemeName = 'light' | 'dark'

type ThemeState = {
	/** Тема самого графа: фон, ноды, связи. */
	graphTheme: ThemeName
	/** Тема остальной страницы: панели, кнопки, фон. */
	pageTheme: ThemeName
	setGraphTheme: (theme: ThemeName) => void
	setPageTheme: (theme: ThemeName) => void
}

export const useThemeStore = create<ThemeState>(set => ({
	graphTheme: 'light',
	pageTheme: 'dark',
	setGraphTheme: graphTheme => set({ graphTheme }),
	setPageTheme: pageTheme => set({ pageTheme }),
}))
