<template>
  <div class="kv">
    <label>{{ label }}</label>
    <input class="input" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" :placeholder="placeholder" />
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  modelValue: { type: [String, Number], default: "" },
  placeholder: { type: String, default: "" }
});
defineEmits(["update:modelValue"]);
</script>
