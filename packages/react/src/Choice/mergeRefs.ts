import { type Ref, type RefCallback } from 'react';

/** Combines refs so a component can keep its own handle on a node and still forward `ref`. */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    }
  };
}
