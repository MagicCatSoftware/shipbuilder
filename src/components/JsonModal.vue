<template>
  <div class="modalBackdrop" @click.self="$emit('close')">
    <div class="modal">
      <div class="modalHeader">
        <strong>{{ title }}</strong>
        <button class="btn" @click="copy">Copy</button>
        <button class="btn danger" @click="$emit('close')">Close</button>
      </div>
      <div class="modalBody">
        <pre class="code">{{ json }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, default: "JSON" },
  json: { type: String, required: true }
});
defineEmits(["close"]);

async function copy() {
  try {
    await navigator.clipboard.writeText(props.json);
    alert("Copied!");
  } catch {
    alert("Copy failed (browser permissions).");
  }
}
</script>
