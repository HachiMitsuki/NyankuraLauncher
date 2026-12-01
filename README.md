<h1 align="center">NyankuraLauncher（にゃんクラランチャー）</h1>

<p align="center">🐱 にゃんクラのメンバーと参加者のための、Minecraft ランチャー</p>

---

サーバーを選ぶだけで、必要な **MOD・NeoForge/Forge/Fabric・Java** を自動で用意してマインクラフトを起動するランチャーです。
はちみつきの **HachiCrauncher（ハチクランチャー）** を写して（フォークして）作りました。HachiCrauncher の機能はすべてそのまま入っています。

> 今は準備中です。にゃんクラのサーバーの住所・MOD の構成・アイコンが決まってから、はちみつきが確かめて公開します。

## HachiCrauncher と分けた物

同じ PC に HachiCrauncher と NyankuraLauncher を両方入れても、設定・ゲームのデータ・更新が混ざらないように、次を分けました。

| 項目 | HachiCrauncher | NyankuraLauncher | 変えたファイル |
| --- | --- | --- | --- |
| アプリの名前 | HachiCrauncher | NyankuraLauncher | `package.json`・`electron-builder.yml` |
| アプリの ID（インストール先・スタートメニュー・アンインストールの登録・タスクバーのまとまりがこれで決まる） | `hachicrauncher` | `nyankuralauncher` | `electron-builder.yml` |
| 設定の置き場（ログイン情報・選んだ鯖など） | `%APPDATA%\HachiCrauncher` | `%APPDATA%\NyankuraLauncher` | `package.json` の productName から決まる |
| ゲームのデータの置き場（MOD・Java・ワールド） | `%APPDATA%\.helioslauncher` | `%APPDATA%\.nyankuralauncher` | `app/assets/js/configmanager.js` |
| ランチャーの更新の取得先（GitHub Releases） | HachiMitsuki/HachiCrauncher | HachiMitsuki/NyankuraLauncher | `electron-builder.yml`・`dev-app-update.yml`・`app/assets/js/scripts/uicore.js`・`app/assets/js/scripts/settings.js` |
| 更新の一時置き場 | `hachicrauncher-updater` | `nyankuralauncher-updater` | `package.json` の name から決まる |
| 配布一覧（distribution.json）の取得先 | hachicrauncher-distro の GitHub Pages | [nyankuralauncher-distro](https://github.com/HachiMitsuki/nyankuralauncher-distro) の GitHub Pages | `app/assets/js/distromanager.js` |
| 試し用の配布一覧に切り替える環境変数 | `HACHICRAUNCHER_DEV_DISTRO` | `NYANKURALAUNCHER_DEV_DISTRO` | `app/assets/js/distromanager.js` |
| 受付口（名簿の確かめ・怪しい MOD の知らせ） | hachicrauncher.hachimitsuki.com | **未定（空）**。空のあいだは送らず、今までどおり起動する | `app/assets/js/hachiapi.js` |
| 画面の題・ようこそ文・リンク | HachiCrauncher | NyankuraLauncher・にゃんクラ | `app/assets/lang/_custom.toml`・`app/assets/lang/en_US.toml`・`app/assets/js/processbuilder.js` |

## 分けずにそのままにした物と理由

- **鯖ごとの作業フォルダの中の決まったファイル名**（`hachicrauncher-shared-options.txt`・`hachicrauncher-shared-config.zip`・`.hachicrauncher-options.json`・`.hachicrauncher-config.json`・`.hachicrauncher-mods.json`）: 配布側の道具と決めてある名前です。ゲームのデータの置き場がもう別なので、混ざりません。
- **配布一覧の拡張キーの名前**（`hachiUserMods`・`hachiWhitelist`・`hachiApi`）と `hachiapi.js` の名前: 配布一覧の決まった名前なので変えていません。
- **Microsoft ログインの client ID**（`app/assets/js/ipcconstants.js`）: HachiCrauncher と同じく HeliosLauncher の試し用の ID のままです。自分の Azure アプリを作ったら差し替えます（手順は [`docs/HachiCrauncher-MicrosoftAuth.md`](./docs/HachiCrauncher-MicrosoftAuth.md)。名前は HachiCrauncher 用のままですが、手順は同じです）。
- **アイコンの絵**（`build/icon.ico`・`build/icon.png`・`app/assets/images/SealCircle.png`・`SealCircle.ico`・`LoadingSeal.png`・`minecraft.icns`）: にゃんクラの絵が決まるまで HachiCrauncher の絵のままです。

## にゃんクラ側で決めて差し替える所

| 決めること | 書く所 |
| --- | --- |
| サーバーの住所・Minecraft の版・MOD の構成 | 配布一覧のリポジトリ [nyankuralauncher-distro](https://github.com/HachiMitsuki/nyankuralauncher-distro) の `server.config.js`（`node gen_server.js` で distribution.json を作る） |
| 受付口（名簿の確かめ・怪しい MOD の知らせ） | 配布一覧の鯖の項目 `hachiApi`（ランチャーの更新なしで変えられる）か、`app/assets/js/hachiapi.js` の `DEFAULT_API_BASE` |
| アイコン | 上の 6 つの画像ファイル |
| Microsoft ログインの client ID | `app/assets/js/ipcconstants.js` |
| Discord の「プレイ中」の表示 | 配布一覧の `discord.clientId` |

## 開発と組み立て

**必要な物:** [Node.js](https://nodejs.org/) v22

```bash
git clone https://github.com/HachiMitsuki/NyankuraLauncher.git
cd NyankuraLauncher
npm ci
npm start          # 開発用に起動
```

- **試しの配布一覧を使う**: 環境変数 `NYANKURALAUNCHER_DEV_DISTRO=1` を付けて起動し、`%APPDATA%\NyankuraLauncher\distribution_dev.json` を置く（ゲームのデータの置き場 `%APPDATA%\.nyankuralauncher` ではない）。参加者の PC では設定しない。
- **インストーラを作る**: `npm run dist:win`（Windows）・`npm run dist:mac`・`npm run dist:linux`。GitHub Releases への公開（リリース）は、はちみつきが確かめてから行う。
- 開発者コンソールは `Ctrl + Shift + I`（コンソールに知らないコードを貼り付けないこと）

## HachiCrauncher の直しを取り込むとき

このリポジトリには、HachiCrauncher を読むだけのつなぎ先 `hachicrauncher` を入れてあります（そちらへは送れない設定。HeliosLauncher の `upstream` も同じ）。

```bash
git fetch hachicrauncher
git merge hachicrauncher/main   # 名前・取得先の行がぶつかったら、NyankuraLauncher 側の値を残す
```

## クレジット

NyankuraLauncher は **HachiCrauncher**（はちみつき）を写して作り、HachiCrauncher は **[HeliosLauncher](https://github.com/dscalzi/HeliosLauncher)**（MIT License, © Daniel "dscalzi" Scalzi / Aventium Softworks）をもとにしています。原作者に感謝します。

## ライセンス

[MIT License](./LICENSE.txt) — もとの HeliosLauncher のライセンスを受け継いでいます。
