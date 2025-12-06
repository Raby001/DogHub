<template>
  <header class="w-full font-Nunito  border-b border-gray-200 bg-white ">

    <!-- ROW 1: TOP BAR -->
    <div class="border-b border-gray-200 ">
      <div class="container mx-auto px-4 py-2 flex justify-between items-center text-sm font-Nunito  text-gray-800">

        <div class="flex items-center space-x-20" style="margin-left: -6rem;">
          <div class="flex items-cente mt-2">
            <img src="@/assets/HeaderImages/Phone.png" alt="">+885 123 456 789
          </div>
          <a href="#" class="flex items-center hover:text-orange-500 transition">
            <img src="@/assets/HeaderImages/Telegram App.png" alt="">+885 123 456 789
          </a>
        </div>

        <div class="flex items-center space-x-20" style="margin-right: -3rem;">
          <a href="#" class="flex items-center hover:text-orange-500 transition font-Nunito ">
            <img src="@/assets/HeaderImages/About.png" alt="" class="w-[25px]">  About Us
          </a>

          <div class="flex items-center space-x-20 border-gray-300 font-Nunito">
            <a href="#" class="flex items-center hover:text-orange-500 transition">
              <img src="@/assets/HeaderImages/Instagram Circle.png" alt="" class="w-[25px]"> Instagram
            </a>
            <a href="#" class="flex items-center hover:text-orange-500 transition">
              <img src="@/assets/HeaderImages/Facebook f.png" alt="" class="w-[25px]"> Facebook
            </a>
            <a href="#" class="flex items-center hover:text-orange-500 transition">
              <img src="@/assets/HeaderImages/X.png" alt="" class="w-[25px]"> X
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- ROW 2: MAIN HEADER  -->
    <div class="container mx-auto px-4 py-5 flex items-center justify-between gap-8">

      <a href="/" class="text-3xl select-none whitespace-nowrap" style="margin-left: -6rem;">
        <img src="@/assets/HeaderImages/Logo.png" alt="">
      </a>

      <div class="flex-grow max-w-xl relative" style="margin-left: -4rem;">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search for supplies"
          class="w-full border border-orange-300 rounded-md py-2.5 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-600 placeholder-gray-400"
        />
        <button class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500">
         <img src="@/assets/HeaderImages/Search.png" alt="">
        </button>
      </div>

      <div class="flex items-center space-x-12" style="margin-right: -4rem;">

        <button class="flex items-center px-4 py-2 border border-orange-300 rounded-lg text-gray-800 hover:bg-orange-500 transition">
          <span class="mr-2 font-Nunito cursor-pointer">Wish Lists</span>
          <img src="@/assets/HeaderImages/Favorite.png" alt="" class="h-5">
        </button>

        <button class="relative flex items-center px-6 py-2 bg-[#FFAA0C] text-white rounded-lg hover:bg-orange-500 transition shadow-sm">
          <img src="@/assets/HeaderImages/Shopping Cart.png" alt="" class="h-5">
          <span class="font-bold font-Nunito cursor-pointer">CARTS</span>
          <span class="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold
          w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
          {{ cart.cartCount }}
        </span>
        </button>

        <button class="cursor-pointer font-bold px-8 py-2 bg-[#FFAA0C] text-white font-Nunito  rounded-lg hover:bg-orange-500 transition shadow-sm">
          Login
        </button>
      </div>
    </div>

    <!-- ROW 3: NAVIGATION BAR -->
    <div class="container mx-auto px-4 pb-2">
      <nav class="flex items-center space-x-8 text-lg" style="margin-left: -5rem;">

        <a href="#" class="flex items-center text-gray-800 font-Nunito  font-bold hover:text-orange-500 transition">
          <img src="@/assets/HeaderImages/Home.png" alt="">  Home
        </a>

        <!-- CLICKABLE DROPDOWN -->
        <div class="relative">
          <!-- Main clickable button for "All Products" -->
          <button
            @click="toggleDropdown"
            class="flex items-center text-gray-800 font-Nunito  font-bold hover:text-orange-500 transition cursor-pointer px-3 py-2 rounded-md"
            :class="{ 'bg-orange-50': isDropdownOpen }"
          >
            <img src="@/assets/HeaderImages/Product.png" alt="">
            All Products
            <p class="mb-0.5 ml-2" :class="{ 'rotate-180': isDropdownOpen }">⌵</p>
          </button>

          <!-- Dropdown menu content (Shows/hides on click) -->
          <div
            v-if="isDropdownOpen"
            class="absolute top-full left-0 mt-2 w-48 bg-white border border-orange-300 shadow-xl rounded-lg z-50 divide-y divide-orange-300"
          >
            <!-- Item 1: Foods -->
            <a
              href="#"
              @click.prevent="closeDropdown"
              class="flex items-center px-4 py-3 text-lg font-Nunito  text-gray-800 hover:bg-orange-50 transition"
            >
              <img src="@/assets/HeaderImages/Food.png" alt="" style="margin-right: 1rem;">  Foods
            </a>
            <!-- Item 2: Clothes -->
            <a
              href="#"
              @click.prevent="closeDropdown"
              class="flex items-center px-4 py-3 text-lg font-Nunito  text-gray-800 hover:bg-orange-50 transition"
            >
              <img src="@/assets/HeaderImages/Clothes.png" alt="" style="margin-right: 1rem;">Clothes
            </a>
            <!-- Item 3: Toys -->
            <a
              href="#"
              @click.prevent="closeDropdown"
              class="flex items-center px-4 py-3 text-lg font-Nunito  text-gray-800 hover:bg-orange-50 transition"
            >
              <img src="@/assets/HeaderImages/Toy.png" alt="" style="margin-right: 1rem;">Toys
            </a>
            <!-- Item 4: Others -->
            <a
              href="#"
              @click.prevent="closeDropdown"
              class="flex items-center px-4 py-3 text-lg font-Nunito  text-gray-800 hover:bg-orange-50 transition"
            >
              <img src="@/assets/HeaderImages/More.png" alt="" style="margin-right: 1rem;">Others
            </a>
          </div>
        </div>

        <a href="#" class="flex items-center text-gray-800 font-Nunito  font-bold hover:text-orange-500 transition">
          <img src="@/assets/HeaderImages/Fire.png" alt="">
          Best Selling Products
        </a>

      </nav>
    </div>
  </header>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useCartStore } from "@/stores/cartStore";
const cart = useCartStore();

defineProps<{
  cartCount: number
}>();

const searchQuery = ref('');
const isDropdownOpen = ref(false);

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const closeDropdown = () => {
  isDropdownOpen.value = false;
};
</script>

