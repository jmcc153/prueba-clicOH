export interface Columns<T> {
  key: keyof T;
  label: string;
}

export interface Actions<T> {
  key: string
  label: string
  ariaLabel?: string
  action: (item: T) => void
}