export function findSuperComponent(comp, name) {
  if (
    comp.$options &&
    comp.$options._componentTag &&
    camelToMidLine(comp.$options._componentTag) === camelToMidLine(name)
  ) {
    return comp
  }
  if (comp.$parent) {
    return findSuperComponent(comp.$parent, name)
  }
}

export function findSubComponent(comp, name) {
  for (let child of comp.$children) {
    if (
      child.$options &&
      child.$options._componentTag &&
      camelToMidLine(child.$options._componentTag) === camelToMidLine(name)
    ) {
      return child
    }
  }
  for (let child of comp.$children) {
    if (child.$children && child.$children.length > 0) {
      return findSubComponent(child, name)
    }
  }
}

function camelToMidLine(str) {
  let temp = str.replace(/[A-Z]/g, function (match) {
    return '-' + match.toLowerCase();
  });
  if (temp.slice(0, 1) === '-') {
    temp = temp.slice(1);
  }
  return temp
}