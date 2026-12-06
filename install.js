// Downloads the newest Z-Scale release from GitHub and unzips it into app/
// IceStorm GitHub account: IceStorm-Phoenix
const ZIP_URL = "https://github.com/IceStorm-Phoenix/Z-scale/releases/latest/download/Z-Scale.zip"
module.exports = {
  run: [{
    method: "fs.download",
    params: {
      url: ZIP_URL,
      dir: "app"
    }
  }, {
    method: "shell.run",
    params: {
      path: "app",
      message: "tar -xf Z-Scale.zip"   // Windows 10+ built-in tar reads zip files
    }
  }, {
    method: "fs.rm",
    params: {
      path: "app/Z-Scale.zip"
    }
  }, {
    method: "notify",
    params: {
      html: "Z-Scale is installed. Click Start."
    }
  }]
}
