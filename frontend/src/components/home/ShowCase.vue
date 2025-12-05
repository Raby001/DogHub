<template>
  <div class="bg-orange-50 border border-gray-300 py-3.5" style="margin-top: -12.5rem;">
    <div class="container mx-auto">
      <div class="flex items-center gap-14">

        <!-- Dog Image Left -->
        <div class="flex-shrink-0 w-100 h-120" style="margin-left: -7rem;">
          <img :src="dogImage" :alt="title">
        </div>

        <!-- Content Right -->
        <div class="flex-grow" style="margin-top: -4rem;">

          <!-- Discount Badge with Title -->
          <div class="flex items-start gap-6 mb-4 mt-30">
            <!-- Discount Bubble -->
            <img src="@/assets/ShowcaseImages/discount.png" class="h-50 mb-15" style="margin-left: -4rem; margin-top: -10rem;">

            <!-- Title and Icon -->
              <h2 v-html="title" class="text-8xl text-gray-800 text-start font-Nunito" style="margin-top: -5rem;"></h2>
          </div>

          <!-- Description -->
          <p class="text-gray-700 text-xl mb-6 leading-relaxed max-w-md text-justify ml-64 font-Nunito">
            {{ description }}
          </p>

          <div class="flex flex-col items-center" style="margin-left: -38rem; margin-top: -6.5rem;">
            <!-- Button -->
            <button
              @click="$emit('shopNow')"
               class="px-8 py-3 bg-[#FFAA0C] text-white cursor-pointer font-Nunito rounded-md hover:bg-orange-500 transition text-2xl mb-4 w-fit">
              {{ buttonText }}
            </button>

            <!-- Paw Icon -->
            <div v-if="pawImage" class="w-12 h-12">
              <img :src="pawImage" :alt="'paw'" class="w-full h-full object-contain">
            </div>
          </div>
        </div>
        <div>
          <img :src="boneImage" alt="icon" class="w-20 h-18 mr-16">
          <img :src="boneImage" alt="icon" class="w-20 h-18 ml-10 mb-70"  style="margin-top: -2rem;">
        </div>

      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  buttonText: string;
  dogImage: string;
  boneImage: string;
  pawImage: string;
}>();

defineEmits<{
  shopNow: [];
}>();
</script>
