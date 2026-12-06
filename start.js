// Z-Scale opens its own window (it starts itself in the background), so this step ends right away.
module.exports = {
  run: [{
    method: "shell.run",
    params: {
      path: "app/Z-Scale",
      message: "Z-Scale.exe"
    }
  }]
}
