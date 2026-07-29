<template>
    <div class="flex items-center">
        <span class="version">nPanel {{ version }}</span>
        <el-tag v-if="version === 'Waiting'" round class="ml-2.5">{{ $t('setting.upgrading') }}</el-tag>
    </div>
</template>

<script setup lang="ts">
import { getSettingBaseInfo } from '@/api/modules/setting';
import { onMounted, ref } from 'vue';

defineProps({
    footer: {
        type: Boolean,
        default: false,
    },
});

const version = ref<string>('');

onMounted(async () => {
    const res = await getSettingBaseInfo();
    version.value = res.data.systemVersion;
});
</script>

<style lang="scss" scoped>
.version {
    margin-left: 8px;
    font-size: 14px;
    color: var(--panel-color-primary-light-4);
    letter-spacing: 0.5px;
    font-family: auto;
}
</style>
