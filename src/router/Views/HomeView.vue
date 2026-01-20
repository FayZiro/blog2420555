<template>
  <div class="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      <div class="flex justify-between items-center mb-6">
        <p class="text-gray-700 text-lg">Welcome!,{{ auth?.currentUser?.email }}</p>
        <div class="flex gap-4">
          <button @click="logout"
            class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
            Logout
          </button>
        </div>
      </div>
      <div class="text-center">
        <h2 class="mt-6 text-4xl font-extrabold text-gray-900">
          My Awesome Blog :D !
        </h2>
        <p class="mt-2 text-lg text-gray-600">
          \~ o(^▽^)o ~/
        </p>
      </div>

      <div class="flex justify-start">
        <router-link to="/createPost"
          class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          Create Post
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Blog Post Card 1 -->
        <article v-for="post in posts" :key="post.id" class="bg-white rounded-lg shadow-md overflow-hidden p-6">
          <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ post.title }}</h3>
          <p class="text-gray-600 text-sm">{{ post.createdAt.toDate().toLocaleDateString() }}</p>
          <p class="mt-4 text-gray-700">{{ post.content }}</p>
          <button @click="deletePost(post.id)"
            class="mt-4 px-2 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
            Delete
          </button>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { signOut } from 'firebase/auth'
import { auth, db } from '../../firebase/config'
import { useRouter } from 'vue-router'
import { collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore'

let posts = ref([])


const fetchPosts = async () => {
  const q = query(
    collection(db, 'posts'),
    orderBy('createdAt', 'desc')
  );

  const snapShot = await getDocs(q);
  posts.value = snapShot.docs.map(doc => {
    return {
      id: doc.id,
      ...doc.data()
    }

  })
  console.log(posts.value)
}

const deletePost = async (id) =>{
 await deleteDoc(doc(db,'posts',id))
 fetchPosts();
}

onMounted(fetchPosts)


const router = useRouter()

const logout = async () => {
  await signOut(auth)
  router.push('/login')
}


</script>

<style scoped></style>