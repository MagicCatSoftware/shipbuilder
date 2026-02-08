<template>
  <div v-if="!node" class="small">Select a node to edit.</div>

  <template v-else>
    <div class="kv">
      <label>Name</label>
      <input class="input" :value="node.name" @input="onName($event.target.value)" />
    </div>

    <div class="kv">
      <label>Tag</label>
      <input class="input" :value="node.tag" disabled />
    </div>

    <div class="hr"></div>

    <h4 style="margin:0 0 8px 0;">Props</h4>
    <div class="small" style="margin-bottom:10px;">Common: text/src/alt/placeholder + repeater settings.</div>

    <PropertyField
      label="text"
      :modelValue="node.props?.text ?? ''"
      @update:modelValue="(v)=>setProp('text', v)"
      placeholder="Text or {{binding}}"
      v-if="supportsText"
    />

    <PropertyField
      label="src"
      :modelValue="node.props?.src ?? ''"
      @update:modelValue="(v)=>setProp('src', v)"
      placeholder="https://..."
      v-if="node.tag==='img'"
    />

    <PropertyField
      label="alt"
      :modelValue="node.props?.alt ?? ''"
      @update:modelValue="(v)=>setProp('alt', v)"
      placeholder="Alt text"
      v-if="node.tag==='img'"
    />

    <PropertyField
      label="placeholder"
      :modelValue="node.props?.placeholder ?? ''"
      @update:modelValue="(v)=>setProp('placeholder', v)"
      placeholder="Type..."
      v-if="node.tag==='input'"
    />

    <div class="hr"></div>

    <h4 style="margin:0 0 8px 0;">Repeater</h4>
    <div class="kv">
      <label>Repeat</label>
      <select class="select" :value="String(!!node.props?.repeat)" @change="setRepeat($event.target.value==='true')">
        <option value="false">Off</option>
        <option value="true">On</option>
      </select>
    </div>

    <div class="kv" v-if="node.props?.repeat">
      <label>Source</label>
      <input class="input" :value="node.props?.repeatSource || 'data.items'" @input="setProp('repeatSource', $event.target.value)" />
    </div>

    <div class="small" v-if="node.props?.repeat">
      Use <span class="pill">&#123;&#123;item.title&#125;&#125;</span>
    </div>

    <div class="hr"></div>

    <h4 style="margin:0 0 8px 0;">Styles (MVP)</h4>
    <PropertyField label="padding" :modelValue="node.styles?.padding ?? ''" @update:modelValue="(v)=>setStyle('padding', v)" placeholder="12px" />
    <PropertyField label="margin" :modelValue="node.styles?.margin ?? ''" @update:modelValue="(v)=>setStyle('margin', v)" placeholder="0" />
    <PropertyField label="display" :modelValue="node.styles?.display ?? ''" @update:modelValue="(v)=>setStyle('display', v)" placeholder="flex / grid / block" />
    <PropertyField label="gap" :modelValue="node.styles?.gap ?? ''" @update:modelValue="(v)=>setStyle('gap', v)" placeholder="10px" />
    <PropertyField label="width" :modelValue="node.styles?.width ?? ''" @update:modelValue="(v)=>setStyle('width', v)" placeholder="100% / 320px" />
    <PropertyField label="color" :modelValue="node.styles?.color ?? ''" @update:modelValue="(v)=>setStyle('color', v)" placeholder="#fff" />
    <PropertyField label="background" :modelValue="node.styles?.background ?? ''" @update:modelValue="(v)=>setStyle('background', v)" placeholder="rgba(...)" />
    <PropertyField label="border" :modelValue="node.styles?.border ?? ''" @update:modelValue="(v)=>setStyle('border', v)" placeholder="1px solid ..." />
    <PropertyField label="borderRadius" :modelValue="node.styles?.borderRadius ?? ''" @update:modelValue="(v)=>setStyle('borderRadius', v)" placeholder="12px" />

    <div class="hr"></div>
    <div class="small">
      Next step: add a full CSS property catalog + type-safe editors (color picker, number+unit, select lists).
    </div>
  </template>
</template>

<script setup>
import { computed } from "vue";
import { useBuilderStore } from "../store/builder.js";
import PropertyField from "./PropertyField.vue";

const store = useBuilderStore();
const node = computed(() => store.selectedNode);

const supportsText = computed(() => {
  const t = node.value?.tag;
  return ["p","span","div","h1","h2","h3","h4","button","label"].includes(t);
});

function onName(v) {
  store.renameNode(store.selectedNodeId, v);
}

function setProp(key, val) {
  const patch = {};
  patch[key] = val;
  store.updateNodeProps(store.selectedNodeId, patch);
}

function setStyle(key, val) {
  const patch = {};
  patch[key] = val;
  store.updateNodeStyles(store.selectedNodeId, patch);
}

function setRepeat(on) {
  if (on) {
    store.updateNodeProps(store.selectedNodeId, { repeat: true, repeatSource: node.value?.props?.repeatSource || "data.cards" });
  } else {
    const props = { ...(node.value?.props || {}) };
    delete props.repeat;
    delete props.repeatSource;
    store.updateNodeProps(store.selectedNodeId, props);
  }
}
</script>
