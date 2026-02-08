import { deepClone } from "../lib/deepClone.js";
import { getByPath, setByPath } from "../lib/binding.js";

export function createDataRuntime(initialData = {}) {
  const state = {
    data: deepClone(initialData),
    vars: {} // “state variables” for no-code flows
  };

  return {
    state,
    get(path) {
      return getByPath(state, path);
    },
    set(path, value) {
      setByPath(state, path, value);
    },
    append(path, value) {
      const arr = getByPath(state.data, path);
      if (!Array.isArray(arr)) {
        // create array if missing
        setByPath(state.data, path, []);
      }
      const arr2 = getByPath(state.data, path);
      arr2.push(value);
    }
  };
}
