export class DashboardMetricsDto {

    constructor(

        public readonly products: number,

        public readonly categories: number,

        public readonly users: number,

        public readonly stock: number

    ) {}

    static create(

        products: number,

        categories: number,

        users: number,

        stock: number

    ) {

        return new DashboardMetricsDto(

            products,

            categories,

            users,

            stock

        );

    }

}