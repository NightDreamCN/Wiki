import { defineAsyncComponent } from 'vue';

export default {
	CharacterInfo: defineAsyncComponent(() => import('./CharacterInfo.vue')),
	Tips: defineAsyncComponent(() => import('./Tips.vue'))
}
