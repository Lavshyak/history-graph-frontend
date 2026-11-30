import {
	Background,
	MarkerType,
	ReactFlow,
} from '@xyflow/react'
import type { ComponentProps, ReactNode, Ref } from 'react'
import { useMemo } from 'react'
import type { StoreApi } from 'zustand/vanilla'
import { useStore } from 'zustand/react'

import ConnectionLine from '@/entities/ConnectionLine/ConnectionLine.tsx'
import { EventNode } from '@/entities/EventNode/EventNode.tsx'
import FloatingEdge from '@/entities/FloatingEdge/FloatingEdge.tsx'
import { useThemeStore } from '@/shared/UiStore/useThemeStore.ts'
import type { XfNodesLocalState } from '@/widgets/GraphBoard/hooks/useXfNodesLocalState.ts'
import type { XfEdge as GraphXfEdge, XfNode as GraphXfNode } from '@/shared/types/xyflow.ts'

const connectionLineStyle = {
	stroke: 'var(--graph-edge-default)',
}

const nodeTypes = {
	EventNode,
}

const edgeTypes = {
	FloatingEdge,
}

// Цвет стрелки задаётся в самом <marker>, поэтому это должен быть конкретный
// цвет, а не var(...): из значения строится id маркера в defs React Flow.
const edgeArrowColorByTheme = {
	light: '#b1b1b7',
	dark: '#8a8a8a',
} as const

type FlowProps = Omit<
	ComponentProps<typeof ReactFlow>,
	'nodes' | 'edges' | 'children' | 'ref'
>

type GraphFlowCanvasProps = {
	nodesStore: StoreApi<XfNodesLocalState>
	edges: readonly Readonly<GraphXfEdge>[]
	flowRef: Ref<HTMLDivElement>
	flowProps: FlowProps
	children: ReactNode
}

export function GraphFlowCanvas({
	nodesStore,
	edges,
	flowRef,
	flowProps,
	children,
}: GraphFlowCanvasProps) {
	const nodes = useStore(nodesStore, state => state.xfNodes)
	const graphTheme = useThemeStore(state => state.graphTheme)
	const defaultEdgeOptions = useMemo(
		() => ({
			markerEnd: {
				type: MarkerType.ArrowClosed,
				color: edgeArrowColorByTheme[graphTheme],
			},
		}),
		[graphTheme],
	)

	return (
		<ReactFlow
			ref={flowRef}
			nodes={nodes as GraphXfNode[]}
			edges={edges as GraphXfEdge[]}
			nodeTypes={nodeTypes}
			edgeTypes={edgeTypes}
			defaultEdgeOptions={defaultEdgeOptions}
			connectionLineComponent={ConnectionLine}
			connectionLineStyle={connectionLineStyle}
			{...flowProps}
		>
			<Background />
			{children}
		</ReactFlow>
	)
}
