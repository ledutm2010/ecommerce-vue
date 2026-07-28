export interface BaseRepository<T> {

    findAll(
        page?: number,
        size?: number
    ): Promise<T[]>;

    findById(id: string): Promise<T | null>;

    create(entity: T): Promise<T>;

    update(entity: T): Promise<T>;

    delete(id: string): Promise<void>;

    count(): Promise<number>;

}