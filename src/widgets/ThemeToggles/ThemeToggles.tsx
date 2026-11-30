import { Segmented, Space } from 'antd'
import { type ThemeName, useThemeStore } from '@/shared/UiStore/useThemeStore.ts'

const themeOptions: { label: string; value: ThemeName }[] = [
	{ label: 'Светлая', value: 'light' },
	{ label: 'Тёмная', value: 'dark' },
]

export function ThemeToggles() {
	const graphTheme = useThemeStore(state => state.graphTheme)
	const pageTheme = useThemeStore(state => state.pageTheme)
	const setGraphTheme = useThemeStore(state => state.setGraphTheme)
	const setPageTheme = useThemeStore(state => state.setPageTheme)

	return (
		<Space size={24} wrap>
			<Space size={8}>
				<span>Граф:</span>
				<Segmented
					size='small'
					options={themeOptions}
					value={graphTheme}
					onChange={value => setGraphTheme(value as ThemeName)}
				/>
			</Space>
			<Space size={8}>
				<span>Страница:</span>
				<Segmented
					size='small'
					options={themeOptions}
					value={pageTheme}
					onChange={value => setPageTheme(value as ThemeName)}
				/>
			</Space>
		</Space>
	)
}

export default ThemeToggles
