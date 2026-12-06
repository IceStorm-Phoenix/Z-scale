// Gets the newest launcher scripts, then the newest Z-Scale release (your skin, mode + Look settings are kept;
// 1.1 keeps them in app/Z-Scale/app/settings.json, 1.0 had them in app/Z-Scale/settings.json).
module.exports = {
  run: [{
    method: "shell.run",
    params: {
      message: "git pull"
    }
  }, {
    method: "fs.copy",
    params: {
      src: "app/Z-Scale/settings.json",
      dest: "settings.backup.json"
    },
    when: "{{exists('app/Z-Scale/settings.json')}}"
  }, {
    method: "fs.copy",
    params: {
      src: "app/Z-Scale/app/settings.json",
      dest: "settings.backup.json"
    },
    when: "{{exists('app/Z-Scale/app/settings.json')}}"
  }, {
    method: "fs.rm",
    params: {
      path: "app"
    }
  }, {
    method: "script.start",
    params: {
      uri: "install.js"
    }
  }, {
    method: "fs.copy",
    params: {
      src: "settings.backup.json",
      dest: "app/Z-Scale/app/settings.json"
    },
    when: "{{exists('settings.backup.json')}}"
  }]
}
