import nav from '@/configs/nav'
import { deepCopyPojo } from '@/utils/objectUtils'

export function getMenuFromPermission(name) {
  let start = name.indexOf('[')
  let end = name.indexOf(']')

  if (start >= 0 && end >= 0) {
    return name.substring(start + 1, end)
  } else {
    return name
  }
}

function findMenu(navs, name) {
  for (let n of navs) {
    if (n.name && n.name === name) {
      return n
    }
  }

  for (let n of navs) {
    if (n.children) {
      let next = findMenu(n.children, name)
      if (next) {
        return next
      }
    }
  }
}

export function getTitleByPermission(name) {
  let start = name.indexOf('[')
  let end = name.indexOf(']')
  if (start < 0 || end < 0) {
    return name
  }
  let prefix = name.substring(0, start)
  let menuName = name.substring(start + 1, end)

  let menu = findMenu(nav, menuName)
  if (!menu) {
    return name
  }
  let title = menu.meta.title
  return title ? `${prefix}[${title}]` : name
}

export function getNavFromUser(user) {
  return getNavWithWhitelist(getWhitelistFromUser(user))

}

function getWhitelistFromUser(user) {
  let whitelist = []
  let roles = user.roles
  if (roles && roles.length > 0) {
    let permissions = roles
      .filter(role => !role.disabled)
      .map(role => role.permissions)
      .reduce((p, n) => p.concat(n))
    if (permissions && permissions.length > 0) {
      permissions.forEach(permission => {
        if (!permission.disabled) {
          whitelist.push(getMenuFromPermission(permission.name))
        }
      })
    }
  }
  return whitelist
}

function calcNav(navs, whitelist) {
  if (!navs || navs.length <= 0) {
    return
  }
  for (let i = 0; i < navs.length; i++) {
    let n = navs[i]
    if (!whitelist || n.meta.auth && whitelist.indexOf(n.name) < 0) {
      navs.splice(i--, 1)
    }
    calcNav(n.children, whitelist)
  }
}

function cleanNav(navs) {
  if (!navs || navs.length <= 0) {
    return
  }
  for (let i = 0; i < navs.length; i++) {
    let n = navs[i]
    if (n.children && n.children.length <= 0) {
      navs.splice(i--, 1)
    }
    cleanNav(n.children)
  }
}

function getNavWithWhitelist(whitelist) {
  let navCopy = deepCopyPojo(nav)
  calcNav(navCopy, whitelist)
  cleanNav(navCopy)
  return navCopy
}