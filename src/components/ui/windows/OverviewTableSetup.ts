import type { Marker } from "@/types/game";
import type { TableColumn } from "../form/TableSetup";
import { shortId } from "./DroneTableSetup";

export const overviewColumns: TableColumn<Marker>[] = [
  { header: 'track', cell: (m) => shortId(m.key)},
  { header: 'unit', cell: (m) => m.label },
  { header: 'distance', cell: (m) => Math.round(m.distance), sort: (am, bm) => am.distance > bm.distance ? -1 : 1 }
]
