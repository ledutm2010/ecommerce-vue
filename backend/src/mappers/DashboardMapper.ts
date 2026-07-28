import { DashboardMetricsDto } from "../dto/dashboard/DashboardMetricsDto";
import { DashboardResponseDto } from "../dto/dashboard/DashboardResponseDto";

import { ProductMapper } from "./ProductMapper";
import { UserMapper } from "./UserMapper";

export class DashboardMapper {

    static toDto(data: {

        metrics: {

            products: number;

            categories: number;

            users: number;

            stock: number;

        };

        latestProducts: any[];

        latestUsers: any[];

        lowStockProducts: any[];

    }) {

        return DashboardResponseDto.create(

            DashboardMetricsDto.create(

                data.metrics.products,

                data.metrics.categories,

                data.metrics.users,

                data.metrics.stock

            ),

            ProductMapper.toDtoList(

                data.latestProducts

            ),

            UserMapper.toDtoList(

                data.latestUsers

            ),

            ProductMapper.toDtoList(

                data.lowStockProducts

            )

        );

    }

}