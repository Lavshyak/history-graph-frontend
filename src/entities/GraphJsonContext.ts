import {useContext, useMemo} from "react";
import type {NodeCurrentData, NodeSourceData} from "@/model/node/nodeData.ts";
import type {EdgeCurrentData, EdgeSourceData} from "@/model/edge/edgeData.ts";
import {NodeDatasStateManagerContext} from "@/model/graph/nodeDatasStateManagerContext.ts";
import {EdgeDatasStateManagerContext} from "@/model/graph/edgeDatasStateManagerContext.ts";

// В JSON даты храним строками (Date в JSON.stringify превращается в ISO-строку).
// Остальные поля узла/связи уже JSON-совместимы.
export type GraphJsonNode = Omit<NodeCurrentData, 'timeFrom' | 'timeTo' | 'keywords'> & {
    timeFrom: string
    timeTo: string
    keywords: string[]
}

export type GraphJsonEdge = EdgeCurrentData

export type GraphJson = {
    nodes: GraphJsonNode[]
    edges: GraphJsonEdge[]
}

export type GraphJsonValueType = {
    toJson: () => GraphJson
    fromJson: (graphJson: GraphJson) => void
}

function toIsoString(value: Date | string): string {
    return value instanceof Date ? value.toISOString() : new Date(value).toISOString()
}

function nodeToJson(node: NodeCurrentData): GraphJsonNode {
    return {
        ...node,
        timeFrom: toIsoString(node.timeFrom),
        timeTo: toIsoString(node.timeTo),
        keywords: [...node.keywords],
    }
}

function parseDate(value: string | Date, field: string, nodeId: string): Date {
    const date = value instanceof Date ? value : new Date(value)
    if (Number.isNaN(date.getTime())) {
        throw new Error(`Could not parse node ${nodeId}: invalid ${field} "${String(value)}"`)
    }
    return date
}

export function useGraphJson(): GraphJsonValueType {
    const nodeDatasStateManager = useContext(NodeDatasStateManagerContext)
    const edgeDatasStateManager = useContext(EdgeDatasStateManagerContext)

    return useMemo<GraphJsonValueType>(() => ({
        toJson() {
            return {
                nodes: [...nodeDatasStateManager.allNodeDatasMap.values()].map(n => nodeToJson(n.currentData)),
                edges: [...edgeDatasStateManager.allEdgeDatasMap.values()].map(e => ({...e.currentData})),
            }
        },
        fromJson(graphJson) {
            const nodes = graphJson.nodes ?? []
            const edges = graphJson.edges ?? []

            // Сначала валидируем и готовим данные, и только потом чистим граф:
            // иначе на битом JSON текущий граф остался бы наполовину удалённым.
            const nodeSourceDatas: NodeSourceData[] = []
            const nodeIds = new Set<string>()
            for (const node of nodes) {
                if (nodeIds.has(node.id)) {
                    throw new Error(`Could not load graph from JSON: duplicate node id ${node.id}`)
                }
                nodeIds.add(node.id)
                nodeSourceDatas.push({
                    id: node.id,
                    label: node.label,
                    timeFrom: parseDate(node.timeFrom, 'timeFrom', node.id),
                    timeTo: parseDate(node.timeTo, 'timeTo', node.id),
                    keywords: [...(node.keywords ?? [])],
                    title: node.title,
                    description: node.description,
                })
            }

            const edgeSourceDatas: EdgeSourceData[] = []
            const edgeIds = new Set<string>()
            for (const edge of edges) {
                // Связь без обоих концов некуда рисовать: пропускаем её,
                // иначе в xyflow появится ребро на несуществующую ноду.
                if (!nodeIds.has(edge.fromId) || !nodeIds.has(edge.toId)) continue
                if (edgeIds.has(edge.id)) {
                    throw new Error(`Could not load graph from JSON: duplicate edge id ${edge.id}`)
                }
                edgeIds.add(edge.id)
                edgeSourceDatas.push({
                    id: edge.id,
                    label: edge.label,
                    fromId: edge.fromId,
                    toId: edge.toId,
                })
            }

            nodeDatasStateManager.clear()
            edgeDatasStateManager.clear()

            for (const nodeSourceData of nodeSourceDatas) {
                nodeDatasStateManager.addNodeFromSource(nodeSourceData)
            }
            for (const edgeSourceData of edgeSourceDatas) {
                edgeDatasStateManager.addEdgeFromSource(edgeSourceData)
            }
        },
    }), [nodeDatasStateManager, edgeDatasStateManager])
}
