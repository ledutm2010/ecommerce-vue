export abstract class BaseService<TEntity> {

    protected constructor(
        protected readonly repository: any
    ) {}

    async getAll(...args: any[]) {

        return this.repository.findAll(...args);

    }

    async getById(id: string): Promise<TEntity> {

        const entity = await this.repository.findById(id);

        if (!entity) {

            throw new Error("Registro não encontrado.");

        }

        return entity;

    }

    async delete(id: string): Promise<void> {

        const entity = await this.repository.findById(id);

        if (!entity) {

            throw new Error("Registro não encontrado.");

        }

        await this.repository.delete(id);

    }

}