/**
 * Column definition for DataTable. Columns are static config; rows are passed
 * to the table separately so they can update every frame.
 */
export interface TableColumn<T> {
  header: string;
  /** Fixed width in px; columns without one share the remaining space. */
  width?: number;
  /** What to show in this column's cell for a row. */
  cell: (row: T) => string | number;
  /** Present = the header is clickable; clicking again flips the direction. */
  sort?: (a: T, b: T) => number;
}
