<template>
  <div class="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      <div class="flex justify-between items-center mb-6">
        <p class="text-gray-700 text-lg">Welcome!,{{ auth?.currentUser?.email }}</p>
        <button @click="logout" class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
          Logout
        </button>
      </div>
      <div class="text-center">
        <h2 class="mt-6 text-4xl font-extrabold text-gray-900">
          My Awesome Blog :D !
        </h2>
        <p class="mt-2 text-lg text-gray-600">
          I displayed the user email in the home page and made the logout botton functional<br>
          Can I get the bounce please, Doctor :'>?
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Blog Post Card 1 -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="p-6">
            <h3 class="text-xl font-semibold text-gray-800 mb-2">First Blog Post</h3>
            <p class="text-gray-600 text-sm">Published on January 15, 2026</p>
            <p class="mt-4 text-gray-700">This is the summary of the first blog post. It contains some interesting content and insights for our readers.</p>
            <a href="#" class="mt-4 inline-block text-indigo-600 hover:text-indigo-500 font-medium">Read More &rarr;</a>
          </div>
        </div>

        <!-- Blog Post Card 2 -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="p-6">
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Second Blog Post</h3>
            <p class="text-gray-600 text-sm">Published on January 10, 2026</p>
            <p class="mt-4 text-gray-700">Here's another great article with valuable information. Dive in to learn something new!</p>
            <a href="#" class="mt-4 inline-block text-indigo-600 hover:text-indigo-500 font-medium">Read More &rarr;</a>
          </div>
        </div>

        <!-- Blog Post Card 3 -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="p-6">
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Third Blog Post</h3>
            <p class="text-gray-600 text-sm">Published on January 5, 2026</p>
            <p class="mt-4 text-gray-700">This post covers an exciting topic that you won't want to miss. Enjoy the read!</p>
            <a href="#" class="mt-4 inline-block text-indigo-600 hover:text-indigo-500 font-medium">Read More &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import { signOut } from 'firebase/auth'
  import { auth } from '../../firebase/config'
  import { useRouter } from 'vue-router'

  const router = useRouter()

  const logout = async () => {
    try {
      await signOut(auth)
      router.push('/login')
    } catch (error) {
      console.error('Error logging out:', error)
    }
  }

</script>

<style scoped>

</style>