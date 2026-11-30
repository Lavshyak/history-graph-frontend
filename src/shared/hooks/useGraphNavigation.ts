import {useCallback} from 'react'
import {useReactFlow} from '@xyflow/react'

// Переход к элементу графа без изменения масштаба: fitView по нужным нодам,
// а minZoom/maxZoom фиксируем на текущем зуме. Так карточка оказывается в
// центре, но граф не «прыгает» ближе/дальше при навигации.
export function useGraphNavigation() {
    const {fitView, getZoom} = useReactFlow()

    const goToNodes = useCallback((nodeIds: readonly string[]) => {
        if (nodeIds.length === 0) return

        const zoom = getZoom()
        void fitView({
            nodes: nodeIds.map(id => ({id})),
            duration: 800,
            padding: 0.5,
            maxZoom: zoom,
            minZoom: zoom,
        })
    }, [fitView, getZoom])

    const goToNode = useCallback(
        (nodeId: string) => goToNodes([nodeId]),
        [goToNodes],
    )

    // Карточка связи нарисована на самой связи, поэтому наводим камеру на её
    // концы: середина между ними — это и есть место лейбла.
    const goToEdge = useCallback(
        (fromId: string, toId: string) => goToNodes([fromId, toId]),
        [goToNodes],
    )

    return {goToNode, goToEdge}
}
