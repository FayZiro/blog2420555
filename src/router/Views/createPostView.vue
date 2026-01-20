<template>
    <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mx-auto">
            <div class="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
                <h1 class="text-3xl font-bold text-gray-900 mb-6">Create Post</h1>

                <form @submit.prevent="createPost" class="space-y-6">
                    <div>
                        <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
                            Title
                        </label>
                        <input v-model="title" type="text" id="title" name="title"
                            class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter post title" />
                    </div>

                    <div>
                        <label for="content" class="block text-sm font-medium text-gray-700 mb-2">
                            Content
                        </label>
                        <textarea v-model="content" id="content" name="content" rows="8"
                            class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
                            placeholder="Enter post content"></textarea>
                    </div>

                    <div class="flex justify-end space-x-4">
                        <button type="button"
                            class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">
                            Cancel
                        </button>
                        <button type="submit"
                            class="px-6 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                            Publish
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { auth, db } from '@/firebase/config';
import { addDoc, collection } from 'firebase/firestore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const title = ref("");
const content = ref("");

const createPost = async () => {
    await addDoc(collection(db, 'posts'), {
        title: title.value,
        content: content.value,
        authorId: auth.currentUser.uid,
        email: auth.currentUser.uid,
        createdAt: new Date()
    })
    router.push('/home')
}

</script>

<style scoped></style>