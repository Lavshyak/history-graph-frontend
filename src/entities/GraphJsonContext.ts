import {createContext, useContext} from "react";
import type {NodeCurrentData} from "@/model/node/nodeData.ts";
import type {EdgeCurrentData} from "@/model/edge/edgeData.ts";
import {NodeDatasStateManagerContext} from "@/model/graph/nodeDatasStateManagerContext.ts";
import {EdgeDatasStateManagerContext} from "@/model/graph/edgeDatasStateManagerContext.ts";

export type NodesEdges = { nodes: NodeCurrentData[], edges: EdgeCurrentData[] }

export type GraphJsonContextValueType = {
    toJson: () => NodesEdges,
    fromJson: (nodesEdges: NodesEdges) => void,
}

export const GraphJsonContext = createContext<GraphJsonContextValueType>({
    fromJson() {
    }, toJson() {
        return {nodes: [], edges: []}
    }
})

export function useGraphJson() : GraphJsonContextValueType{
    const nodeDatasStateManager = useContext(NodeDatasStateManagerContext)
    const edgeDatasStateManager = useContext(EdgeDatasStateManagerContext)

    return {
        toJson() {
            return {
                nodes: [...nodeDatasStateManager.allNodeDatasMap.values()].map(n => n.currentData),
                edges: [...edgeDatasStateManager.allEdgeDatasMap.values()].map(n => n.currentData),
            }
        },
        fromJson(nodesEdges) {
            nodeDatasStateManager.clear()
            for (const node of nodesEdges.nodes) {
                nodeDatasStateManager.addNodeFromSource(node)
            }
            for (const edge of nodesEdges.edges) {
                edgeDatasStateManager.addEdgeFromSource(edge)
            }
        }
    }
}