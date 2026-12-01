const { DistributionAPI } = require('helios-core/common')

const ConfigManager = require('./configmanager')

// Old WesterosCraft url.
// exports.REMOTE_DISTRO_URL = 'http://mc.westeroscraft.com/WesterosCraftLauncher/distribution.json'
// にゃんクラ用の配布一覧（HachiCrauncher の hachicrauncher-distro とは別のリポジトリ・2026-12-01）。
// GitHub Pages を有効にするまでは取れない（はちみつきが確かめてから公開する）。
exports.REMOTE_DISTRO_URL = 'https://hachimitsuki.github.io/nyankuralauncher-distro/distribution.json'

// 試しの版を手元で動かすときだけ、公開の配布一覧の代わりにランチャーのフォルダの
// distribution_dev.json を読む（環境変数 NYANKURALAUNCHER_DEV_DISTRO=1）。友だちの PC では設定しない。
// 環境変数の名前を HachiCrauncher（HACHICRAUNCHER_DEV_DISTRO）と分けてあるので、片方の試しがもう片方に効かない。
// ランチャーのフォルダは %APPDATA%\NyankuraLauncher（config.json がある所）。ゲームのデータの
// %APPDATA%\.nyankuralauncher ではない（ここに置くと読み込みの画面から進まなくなる・2026-11-04）。
const DEV_DISTRO = process.env.NYANKURALAUNCHER_DEV_DISTRO === '1'

const api = new DistributionAPI(
    ConfigManager.getLauncherDirectory(),
    null, // Injected forcefully by the preloader.
    null, // Injected forcefully by the preloader.
    exports.REMOTE_DISTRO_URL,
    DEV_DISTRO
)

// プレイ押下時(dlAsync -> refreshDistributionOrFallback -> pullRemote)に
// 常に「pushされた最新」を取得するため、配信インデックスの取得URLに毎回ユニークな
// クエリを付けて GitHub Pages の CDN キャッシュをバイパスする。
// （MOD実体のURLは固定なので影響なし。distribution.json だけ確実に最新化される）
const _pullRemote = api.pullRemote.bind(api)
api.pullRemote = function () {
    const sep = exports.REMOTE_DISTRO_URL.includes('?') ? '&' : '?'
    this.remoteUrl = exports.REMOTE_DISTRO_URL + sep + '_=' + Date.now()
    return _pullRemote()
}

exports.DistroAPI = api