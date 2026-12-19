import {createContext} from "react";
import {type EdgeDatasStateManager} from "@/model/edge/createEdgeDatasStateManager.ts";
import type {EdgeData, EdgeDataIdType} from "@/model/edge/edgeData.ts";
import {createNormalEvent, createNormalKeyedEvent} from "@/shared/lib/events.ts";

export const EdgeDatasStateManagerContext = createContext<EdgeDatasStateManager>({
    allEdgeDatasMap: new Map(),
    nodeIdToEdgeIdsMap: new Map(),
    edgesStateEvents: {
        edgeDataUpdatedEvent: createNormalKeyedEvent(),
        edgeAddedEvent: createNormalEvent(),
        edgeRemovedEvent: createNormalEvent<{
            edgeDataId: EdgeDataIdType
            edgeData: EdgeData
        }>()
    },
    updatedEdgeDataIdsSet: new Set(),
    addEdgeFromSource(): void {
    },
    addEdgeFromCreated() {
    },
    markEdgeForDelete(): void {
    },
    updateEdgeData(): void {
    },
    clear(): void {
    }

})

