
export interface SortableConfig<T> {
  sortable: boolean;
  sortFunc: (a: T, b: T) => number;
  direction?: 'ASC' | 'DESC';
}

export interface TableColumn<T> {
  header: string;
  width: number;
  sort?: SortableConfig<T>;
}

export interface TableData<T> {
  data: T[];
  columns: TableColumn<T>[];
}

const tableSetup = <T>(columns: TableColumn<T>[], rows: T[]): TableData<T> => {
  return {
    data: rows,
    columns: columns,
  }
};

export default tableSetup;
