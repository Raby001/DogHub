<template>
  <div class="w-full font-nunito bg-white">

      <!-- HERO/SHOWCASE SECTION -->
      <ShowCase
        :title="showcase.title"
        :description="showcase.description"
        :discount="showcase.discount"
        :buttonText="showcase.buttonText"
        :dogImage="showcase.dogImage"
        :boneImage="showcase.boneImage"
        :pawImage="showcase.pawImage"
        />

      <!-- FEATURE PRODUCTS SECTION -->
      <div class="w-full px-10 py-10">
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-2xl font-bold text-gray-800">Feature products</h3>
          <button
            class="px-6 py-2 bg-[#FFAA0C] cursor-pointer text-white font-semibold rounded-md hover:bg-orange-500 transition">
            View all
          </button>
        </div>

        <!-- Products Grid -->
        <div class="overflow-hidden relative py-1">
          <div
            class="flex transition-transform duration-500 ease-out"
            :style="{ transform: `translateX(-${currentPage * 100}%)` }">
            <!-- Page wrapper -->
            <div
              v-for="pageIndex in totalPages"
              :key="pageIndex"
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 w-full flex-shrink-0"
            >
              <ProductCard
                v-for="product in featureProducts.slice((pageIndex - 1) * itemsPerPage, pageIndex * itemsPerPage)"
                :key="product.id"
                :product="product"
                @click="openProductDetail(product)"
                @toggle-favorite="toggleFavorite"
                @add-to-cart="addToCart"
              />
            </div>
          </div>
        </div>

        <!-- Product Carousel Controls -->
        <div class="flex items-center justify-center gap-4 mt-6">
          <button @click="prevPage" :disabled="currentPage === 0"
          class="text-2xl text-orange-400 hover:text-orange-600 disabled:opacity-20">❮</button>
          <span class="text-gray-500">{{ currentPage + 1 }} / {{ totalPages }}</span>
          <button @click="nextPage" :disabled="currentPage + 1 === totalPages"
          class="text-2xl text-orange-400 hover:text-orange-600 disabled:opacity-20">❯</button>
        </div>
      </div>

      <!-- RECENTLY VIEWED SECTION -->
      <div v-if="recentlyViewed.length > 0" class="w-full px-10 py-10 border-gray-200">
        <h3 class="text-2xl font-bold text-gray-800 mb-10 text-start">Recently Viewed Products</h3>

        <div class="overflow-hidden relative py-1">
          <div
            class="flex transition-transform duration-500 ease-out"
            :style="{ transform: `translateX(-${recentPage * 100}%)` }">

            <!-- Page wrapper -->
            <div
              v-for="pageIndex in recentTotalPages"
              :key="pageIndex"
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 w-full flex-shrink-0">
              <ProductCard
                v-for="product in recentlyViewed.slice((pageIndex - 1) * recentItemsPerPage, pageIndex * recentItemsPerPage)"
                :key="product.id"
                :product="product"
                @toggle-favorite="toggleFavorite"
                @add-to-cart="addToCart"/>
            </div>

          </div>
        </div>

      <div class="flex items-center justify-center gap-4 mt-6"
        v-if="recentTotalPages > 1">

        <button
          @click="prevRecent"
          :disabled="recentPage === 0"
          class="text-2xl text-orange-400 hover:text-orange-600 disabled:opacity-20">❮
        </button>

        <span class="text-gray-500">
          {{ recentPage + 1 }} / {{ recentTotalPages }}
        </span>

      <button
        @click="nextRecent"
        :disabled="recentPage + 1 === recentTotalPages"
        class="text-2xl text-orange-400 hover:text-orange-600 disabled:opacity-20">❯
      </button>
    </div>
    </div>
  </div>

</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import ShowCase from '@/components/home/ShowCase.vue';
import ProductCard from '@/components/home/FeatureProduct.vue';
import Dog from '@/assets/ShowcaseImages/Dog.png'
import Bone from '@/assets/ShowcaseImages/Bone.png'
import Paw from '@/assets/ShowcaseImages/Pawprint.png'
import type { Product } from '@/types/Product';


interface showcase {
  title: string;
  description: string;
  discount: string;
  buttonText: string;
  dogImage: string;
  boneImage: string;
  pawImage: string;
}

// Showcase data
const showcase = ref<showcase>({
  title: 'Your dog, <br> Our priority',
  description: 'your dog deserve the best quality and healthy food and snacks, and accessories which is what we have to offer at the best, most affordable price',
  discount: '30%',
  buttonText: 'Shop now',
  dogImage: Dog,
  boneImage: Bone,
  pawImage: Paw
});

// Feature products
const featureProducts = ref<Product[]>([
  { id: 1, name: 'Soft Stud Dog Food', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 23.900, originalPrice: 28.900, rating: 4.5, isFavorite: false,inCart: false },
  { id: 2, name: 'Named Tuna Bacon Dog Coat', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 18.000, originalPrice: 22.000, rating: 4.5,isFavorite: false,inCart: false },
  { id: 3, name: 'Cozy Egyptian Straight Bed', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 32.000, originalPrice: 38.000, rating: 4.5,  isFavorite: false,inCart: false },
  { id: 4, name: 'Dog Shady Vest', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 16.900, originalPrice: 19.900, rating: 4.5,  isFavorite: false,inCart: false },
  { id: 5, name: 'Dog Raincoat', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 27.900, originalPrice: 32.900, rating: 4.5,  isFavorite: false,inCart: false },
  { id: 6, name: 'Wool & Waterproof Dog Sweater', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 23.900, originalPrice: 29.000, rating: 4.5, isFavorite: false,inCart: false },
  { id: 7, name: 'Soft Stud Dog Food', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 23.900, originalPrice: 28.900, rating: 4.5, isFavorite: false,inCart: false },
  { id: 8, name: 'Named Tuna Bacon Dog Coat', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 18.000, originalPrice: 22.000, rating: 4.5,isFavorite: false,inCart: false },
  { id: 9, name: 'Cozy Egyptian Straight Bed', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 32.000, originalPrice: 38.000, rating: 4.5,  isFavorite: false,inCart: false },
  { id: 10, name: 'Dog Shady Vest', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 16.900, originalPrice: 19.900, rating: 4.5,  isFavorite: false,inCart: false },
  { id: 11, name: 'Dog Raincoat', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 27.900, originalPrice: 32.900, rating: 4.5,  isFavorite: false,inCart: false },
  { id: 12, name: 'Wool & Waterproof Dog Sweater', image: 'src/assets/ProductImages/Soft Shell Dog Coat.png', price: 23.900, originalPrice: 29.000, rating: 4.5, isFavorite: false,inCart: false }
]);

// Recently viewed products
const recentlyViewed = ref<Product[]>([

]);

//Pagination for productCard
const currentPage = ref(0);
const itemsPerPage = 6;

const totalPages = computed(() =>
  Math.ceil(featureProducts.value.length / itemsPerPage)
);

const nextPage = () => {
  if (currentPage.value < totalPages.value - 1) currentPage.value++;
};

const prevPage = () => {
  if (currentPage.value > 0) currentPage.value--;
};


// Toggle favorite
const toggleFavorite = (product: Product) => {
  // Update ORIGINAL product
  const original = featureProducts.value.find(p => p.id === product.id);
  if (original) {
    original.isFavorite = !original.isFavorite;
  }

  // Update RECENTLY VIEWED clone
  const clone = recentlyViewed.value.find(p => p.id === product.id);
  if (clone) {
    clone.isFavorite = original?.isFavorite ?? !clone.isFavorite;
  }
};

const emit = defineEmits(["update-cart"]);

// Add to cart
const addToCart = (product: Product) => {
  // Mark original as in cart
  const original = featureProducts.value.find(p => p.id === product.id);
  if (original && !original.inCart) {
    original.inCart = true;
  }

  // Update Recently Viewed item
  const clone = recentlyViewed.value.find(p => p.id === product.id);
  if (clone && !clone.inCart) {
    clone.inCart = true;
  }

  // Load existing cart from storage
  let storedCart = JSON.parse(localStorage.getItem("cart") || "[]");

  // If already exists, do nothing
  if (!storedCart.some((p: Product) => p.id === product.id)) {
    storedCart.push(product);
  }

  // Save updated cart
  localStorage.setItem("cart", JSON.stringify(storedCart));

  // Update and store cart count
  const count = storedCart.length;
  localStorage.setItem("cartCount", count.toString());

  // Emit count to header (navbar)
  emit("update-cart", count);
};

const loadCartCount = () => {
  const savedCount = localStorage.getItem("cartCount");
  if (savedCount) {
    emit("update-cart", Number(savedCount));
  }
};

loadCartCount();

const loadCart = () => {
  const saved = localStorage.getItem("cart");
  if (saved) {
    const items = JSON.parse(saved);

    featureProducts.value.forEach(fp => {
      if (items.some((p: Product) => p.id === fp.id)) {
        fp.inCart = true;
      }
    });
  }
};

loadCart();

// Recently Viewed System

const openProductDetail = (product: Product) => {
  addRecentlyViewed(product);

  // For now, no ProductDetail page, so just log
  console.log("Open detail page:", product.name);

  // In the future:
  // router.push(`/product/${product.id}`);
};


const addRecentlyViewed = (product: Product) => {
  // Remove duplicates
  recentlyViewed.value = recentlyViewed.value.filter(p => p.id !== product.id);

  // Add product to the top
  recentlyViewed.value.push(JSON.parse(JSON.stringify(product)));

  // Save to localStorage
  localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed.value));

  // Reset pagination to page 0 (optional but recommended)
  recentPage.value = 0;
};

const loadRecentlyViewed = () => {
  const saved = localStorage.getItem("recentlyViewed");
  if (saved) {
    recentlyViewed.value = JSON.parse(saved);
  }
};

loadRecentlyViewed();

//Pagination for Recently Viewed
const recentPage = ref(0);
const recentItemsPerPage = 6;

const recentTotalPages = computed(() =>
  Math.ceil(recentlyViewed.value.length / recentItemsPerPage)
);

const nextRecent = () => {
  if (recentPage.value < recentTotalPages.value - 1) recentPage.value++;
};

const prevRecent = () => {
  if (recentPage.value > 0) recentPage.value--;
};
</script>
