import * as React from 'react'
import {useContext, useEffect} from 'react'
import type { UseQueryResult } from '@tanstack/react-query'
import type { DtoEventsAndRelationships } from '@/api/generated/types/DtoEventsAndRelationships.ts'
import type { XYPosition } from '@xyflow/react'
import type { NodeDatasStateManager } from '@/model/node/createNodeDatasStateManager.ts'
import type { EdgeDatasStateManager } from '@/model/edge/createEdgeDatasStateManager.ts'
import type { NodeSourceData } from '@/model/node/nodeData.ts'
import type { EdgeSourceData } from '@/model/edge/edgeData.ts'
import { prettifyGraph } from '@/model/graph/prettifyGraph.ts'
import { useToggleStore } from '@/shared/UiStore/useToggleStore.ts'
import {
	generateDevGraph,
	type DevGraphGeneratorParams,
} from '@/shared/dev/generateDevGraph.ts'
import type {
	ResponseConfig,
	ResponseErrorConfig,
} from '@kubb/plugin-client/clients/axios'
import {InitGenContext} from "@/app/InitGenContext.ts";

// Параметры dev графа: (source ноды, created ноды, source связи, created связи, seed).
// Крути эти числа, когда хочется поиграться на графе побольше трёх нод.
export const devGraphGeneratorParams: DevGraphGeneratorParams = {
	sourceNodesCount: 1000,
	createdNodesCount: 0,
	sourceEdgesCount: 0,
	createdEdgesCount: 0,
	randomSeed: 12345,
}/*export const devGraphGeneratorParams: DevGraphGeneratorParams = {
	sourceNodesCount: 300,
	createdNodesCount: 200,
	sourceEdgesCount: 400,
	createdEdgesCount: 400,
	randomSeed: 12345,
}*/

export function useInitializeEffect(
	isInitialized: React.RefObject<boolean>,
	getAllQuery: UseQueryResult<
		ResponseConfig<DtoEventsAndRelationships>,
		ResponseErrorConfig<Error>
	> & {},
	recommendedNodePositionsOnAdd: Map<string, XYPosition>,
	nodeDatasStateManager: NodeDatasStateManager,
	edgeDatasStateManager: EdgeDatasStateManager,
	fitView: () => void,
) {
	const initGenContextValue = useContext(InitGenContext)
	return useEffect(() => {
		if (isInitialized.current) return
		isInitialized.current = true

		if(initGenContextValue){
			void generateDevGraph(
				initGenContextValue.sourceNodesCount,
				initGenContextValue.createdNodesCount,
				initGenContextValue.sourceEdgesCount,
				initGenContextValue.createdEdgesCount,
				initGenContextValue.randomSeed,
				nodeDatasStateManager,
				edgeDatasStateManager,
				initGenContextValue.sort === "desc",
				recommendedNodePositionsOnAdd,
			).then(() => fitViewAfterPaint(fitView))
			return
		}

		const isSortGraph = useToggleStore.getState().isSortGraph

		const rawData = getAllQuery.data?.data

		// Нет данных с сервера — наполняем граф dev генератором.
		if (!rawData || !rawData.events.length) {
			void generateDevGraph(
				devGraphGeneratorParams.sourceNodesCount,
				devGraphGeneratorParams.createdNodesCount,
				devGraphGeneratorParams.sourceEdgesCount,
				devGraphGeneratorParams.createdEdgesCount,
				devGraphGeneratorParams.randomSeed,
				nodeDatasStateManager,
				edgeDatasStateManager,
				isSortGraph,
				recommendedNodePositionsOnAdd,
			).then(() => fitViewAfterPaint(fitView))
			return
		}

		const newNodeSourceDatas: NodeSourceData[] = rawData.events
			.map(n => ({
				description: n.description,
				label: 'label',
				keywords: n.keywords,
				// API присылает ISO-8601 строки, хотя тип Kubb помечает их как Date.
				timeFrom: new Date(n.timeFrom),
				timeTo: new Date(n.timeTo),
				title: n.title,
				id: n.id,
			}))
			.sort((a, b) => a.timeTo.getTime() - b.timeTo.getTime())

		// console.log('newNodeSourceDatas', newNodeSourceDatas)

		const newEdgeSourceDatas: EdgeSourceData[] = rawData.relationships.map(
			r => ({
				id: r.id.toString(),
				label: r.label,
				fromId: r.fromId.toString(),
				toId: r.toId.toString(),
			}),
		)

		prettifyGraph(
			newNodeSourceDatas.map(nsd => nsd.id),
			newEdgeSourceDatas.map(esd => ({
				id: esd.id,
				source: esd.fromId,
				target: esd.toId,
			})),
			isSortGraph,
		)
			.then(nodeIdsPositions => {
				nodeIdsPositions.forEach(idAndPosition => {
					recommendedNodePositionsOnAdd.set(
						idAndPosition.nodeId,
						idAndPosition.position,
					)
				})

				newNodeSourceDatas.forEach(nodeSourceData => {
					nodeDatasStateManager.addNodeFromSource(nodeSourceData)
				})

				newEdgeSourceDatas.forEach(edgeSourceData => {
					edgeDatasStateManager.addEdgeFromSource(edgeSourceData)
				})
			})
			.then(() => fitViewAfterPaint(fitView))
	}, [])
}

function fitViewAfterPaint(fitView: () => void) {
	const sleep = new Promise(resolve => setTimeout(resolve, 1))
	sleep.then(() => {
		fitView()
	})
}
