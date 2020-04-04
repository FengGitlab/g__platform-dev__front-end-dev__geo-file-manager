export function deepCopyPojo(obj) {
  if (!obj) {
    return {}
  }
  return JSON.parse(JSON.stringify(obj));
}

export function copyValues(from, to) {
  let toCopy = deepCopyPojo(to)
  if (!from) {
    return toCopy
  }
  Object.keys(toCopy).forEach(key => {
    let fromVal = from[key]
    if (fromVal !== undefined) {
      toCopy[key] = fromVal
    }
  })
  return toCopy
}