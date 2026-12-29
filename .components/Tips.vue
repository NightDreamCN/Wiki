<script setup lang="ts">
import { type CSSProperties, ref, useTemplateRef, onMounted, onUnmounted } from 'vue';

const iconIndex = ref(0);
const iconRef = useTemplateRef('iconRef');
const iconInterval = ref<number>();

const props = defineProps<{
	icon?: string | string[],
	title: string,
	text?: string,
	color?: {
		bg?: string,
		text?: string,
		border?: string
	},
	iconUpdateTime?: number
}>();

const styles: CSSProperties = {
	'--tips-bg-c': props.color?.bg,
	'--tips-text-c': props.color?.text,
	'--tips-border-c': props.color?.border
};

const iconLoopFn = () => {
	if(!Array.isArray(props.icon)) return;
	iconRef.value!.src = props.icon[++iconIndex.value];
	if(iconIndex.value > props.icon.length - 1) iconIndex.value = 0;
}

onMounted(() => {
	if(!Array.isArray(props.icon)) return;
	iconInterval.value = setInterval(iconLoopFn, props.iconUpdateTime ?? 1500);
});

onUnmounted(() => {
	clearInterval(iconInterval.value);
});
</script>

<template>
	<div class="tips-box" :style="styles">
		<img v-if="icon" class="tips-icon" ref="iconRef" :src="Array.isArray(icon)? icon[iconIndex]: icon" />
		<div class="tips-content">
			<span class="tips-title">{{ title }}</span>
			<span class="tips-text">{{ text }}</span>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.tips-box {
	margin-top: 6px;
	padding: 6px;
	width: 100%;
	display: flex;
	align-items: center;
	color: var(--tips-text-c);
	background-color: var(--tips-bg-c, var(--vp-c-bg-soft));
	border-left: 8px solid var(--tips-border-c, var(--tips-text-c, var(--vp-c-border)));

	.tips-icon {
		width: 64px;
		height: 64px;
		margin: 4px;
	}

	.tips-content {
		display: flex;
		flex-direction: column;

		.tips-title {
			font-size: 18px;
			font-weight: bold;
		}

		.tips-text {
			font-size: 16px;
		}
	}
}
</style>
