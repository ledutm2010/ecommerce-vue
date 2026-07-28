export interface Page<T> {
    data: T[];
    page: number;
    size: number;
}