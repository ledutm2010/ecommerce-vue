<script lang="ts">
import { defineComponent, onMounted } from "vue"

import ProductCard from "../components/ProductCard.vue"

import type { Product } from "../model/product.model"

import { Cart } from "../model/cart.model"

import { cartStore } from "../store/cart"

import { useProductStore } from "../stores/productStore"
import { useCategoryStore } from "../stores/categoryStore"

// PrimeVue
import Button from "primevue/button"
import DataView from "primevue/dataview"
import InputNumber from "primevue/inputnumber"
import ConfirmDialog from "primevue/confirmdialog"
import Card from "primevue/card"

import { useConfirm } from "primevue/useconfirm"

export default defineComponent({

    name: "Home",

    components: {

        ProductCard,

        Button,

        DataView,

        InputNumber,

        ConfirmDialog,

        Card

    },

    setup() {

        const confirm = useConfirm()

        const productStore = useProductStore()

        const categoryStore = useCategoryStore()

        onMounted(async () => {

            await Promise.all([

                productStore.loadProducts(),

                categoryStore.loadCategories()

            ])

        })

        return {

            confirm,

            productStore,

            categoryStore

        }

    },

    computed: {

        products(): Product[] {

            return this.productStore.products

        },

        cartStore() {

            return cartStore

        },

        totalItems(): number {

            return cartStore.cart.getTotalItems()

        },

        finalPrice(): number {

            return cartStore.cart.getFinalPrice()

        }

    },

    methods: {

        addToCart(product: Product) {

            cartStore.cart.addItem(product, 1)

            cartStore.cart = new Cart([

                ...cartStore.cart.items

            ])

            cartStore.cartOpen = true

        },

        removeFromCart(product: Product) {

            cartStore.cart.removeItem(product.id)

            cartStore.cart = new Cart([

                ...cartStore.cart.items

            ])

        },

        removeAllFromCart(product: Product) {

            this.confirm.require({

                message: "Remover todos os itens deste produto?",

                header: "Confirmação",

                icon: "pi pi-exclamation-triangle",

                accept: () => {

                    cartStore.cart.removeAll(product.id)

                    cartStore.cart = new Cart([

                        ...cartStore.cart.items

                    ])

                }

            })

        },

        updateQuantity(

            product: Product,

            quantity: number

        ) {

            if (quantity <= 0) {

                this.removeAllFromCart(product)

                return

            }

            const current =

                cartStore.cart.items.find(

                    item => item.product.id === product.id

                )

            if (!current) return

            const diff = quantity - current.quantity

            if (diff > 0) {

                cartStore.cart.addItem(

                    product,

                    diff

                )

            }

            else if (diff < 0) {

                for (

                    let i = 0;

                    i < Math.abs(diff);

                    i++

                ) {

                    cartStore.cart.removeItem(

                        product.id

                    )

                }

            }

            cartStore.cart = new Cart([

                ...cartStore.cart.items

            ])

        },

        toggleCart() {

            cartStore.cartOpen = !cartStore.cartOpen

        },

        formatCurrency(value: number): string {

            return new Intl.NumberFormat(

                "pt-BR",

                {

                    style: "currency",

                    currency: "BRL"

                }

            ).format(value)

        }

    }

})
</script>

<template>

<div class="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">

    <ConfirmDialog />

    <main class="p-6 max-w-7xl mx-auto">

        <h2 class="text-2xl font-bold mb-4">

            Produtos

        </h2>

        <!-- Loading -->

        <div
            v-if="productStore.loading"
            class="text-center py-10 text-lg"
        >

            Carregando produtos...

        </div>

        <!-- Produtos -->

        <div
            v-else
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >

            <ProductCard

                v-for="product in products"

                :key="product.id"

                :product="product"

                @add-to-cart="addToCart"

            />

        </div>

    </main>

    <!-- Overlay -->

    <div

        v-if="cartStore.cartOpen"

        class="fixed inset-0 bg-black/30 z-40"

        @click="toggleCart"

    />

    <!-- Drawer -->

    <div

        class="fixed top-0 right-0 w-96 h-full bg-white dark:bg-gray-800 shadow-xl transition-all duration-300 z-50"

        :class="cartStore.cartOpen ? 'translate-x-0' : 'translate-x-full'"

    >

        <div class="flex justify-between p-4 border-b">

            <h2 class="text-lg font-bold">

                Carrinho

            </h2>

            <Button

                icon="pi pi-times"

                @click="toggleCart"

            />

        </div>

        <Card

            v-if="cartStore.cart.items.length === 0"

            class="m-4 text-center p-6"

        >

            <template #content>

                <i class="pi pi-shopping-cart text-4xl text-gray-400 mb-3"></i>

                <p class="text-gray-500">

                    Seu carrinho está vazio

                </p>

            </template>

        </Card>

        <DataView

            :value="cartStore.cart.items"

            layout="list"

            v-else

        >

            <template #list="{ items }">

                <div>

                    <div

                        v-for="item in items"

                        :key="item.product.id"

                        class="p-4 border-b flex justify-between items-center gap-3 flex-wrap"

                    >

                        <div>

                            <strong>

                                {{ item.product.name }}

                            </strong>

                            <p class="text-sm text-gray-500">

                                {{ formatCurrency(item.product.price) }}

                            </p>

                            <p class="text-sm font-semibold text-green-600">

                                {{ formatCurrency(item.product.price * item.quantity) }}

                            </p>

                        </div>

                        <div class="flex items-center gap-2">

                            <InputNumber

                                :modelValue="item.quantity"

                                @update:modelValue="val => updateQuantity(item.product, Number(val))"

                                showButtons

                                buttonLayout="horizontal"

                                incrementButtonIcon="pi pi-plus"

                                decrementButtonIcon="pi pi-minus"

                                :min="0"

                            />

                            <Button

                                icon="pi pi-trash"

                                severity="danger"

                                @click="removeAllFromCart(item.product)"

                            />

                        </div>

                    </div>

                </div>

            </template>

        </DataView>

        <div class="p-4 border-t flex justify-between font-bold">

            <span>Total</span>

            <span>

                {{ formatCurrency(finalPrice) }}

            </span>

        </div>

        <div class="p-4">

            <router-link to="/checkout">

                <Button

                    label="Finalizar compra"

                    icon="pi pi-credit-card"

                    class="w-full"

                    severity="success"

                />

            </router-link>

        </div>

    </div>

</div>

</template>