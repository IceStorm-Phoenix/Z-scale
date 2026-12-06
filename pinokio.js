module.exports = {
  version: "7.0",
  title: "Z-Scale",
  description: "Make pictures bigger (×2 / ×4 / ×8) or smaller, sharp and with no seams. Free to use, not to sell. Windows only.",
  icon: "icon.png",
  menu: async (kernel, info) => {
    let installed = info.exists("app/Z-Scale/Z-Scale.exe")
    let running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js")
    }
    if (running.install) {
      return [{ default: true, icon: "fa-solid fa-plug", text: "Installing", href: "install.js" }]
    } else if (running.update) {
      return [{ default: true, icon: "fa-solid fa-terminal", text: "Updating", href: "update.js" }]
    } else if (running.reset) {
      return [{ default: true, icon: "fa-solid fa-terminal", text: "Resetting", href: "reset.js" }]
    } else if (installed) {
      return [{
        default: true, icon: "fa-solid fa-power-off", text: "Start", href: "start.js"
      }, {
        icon: "fa-solid fa-plug", text: "Update", href: "update.js"
      }, {
        icon: "fa-regular fa-circle-xmark", text: "Reset", href: "reset.js"
      }]
    } else {
      return [{ default: true, icon: "fa-solid fa-plug", text: "Install", href: "install.js" }]
    }
  }
}
