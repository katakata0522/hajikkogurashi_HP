# Corner Neighbor公式サイト

**AI Studio での更新手順**　My apps でピン留めした「はじっこぐらしHP（編集・Push用）」を開いて編集します。右上の GitHub で送信先が `verified/ai-studio` であることを確認し、**Push changes to GitHub** を押すと変更が保存されます。サイトの変更は、自動テストに合格した版を `main` に反映すると公開されます。

このリポジトリは、`HTML + CSS + JavaScript` だけで管理する静的サイトです。  
今後は **Jekyll 用の `.md` や `_includes` は触らず**、公開用の `html` を直接編集します。

## まず触る場所

- `index.html`
  トップページ
- `aboutus.html`
  私たちについて
- `members.html`
  メンバー紹介
- `news.html`
  お知らせ
- `portfolio.html`
  作品一覧
- `coming-soon.html`
  制作中ページ
- `privacy-policy.html`
  プライバシーポリシー
- `terms-of-service.html`
  利用規約
- `404.html`
  404ページ

## デザインを変える場所

- `assets/css/main.css`
  サイト全体の共通デザイン
- `assets/css/index.css`
  トップページ専用の見た目
- `assets/css/portfolio.css`
  作品一覧ページ専用の見た目
- `assets/images/`
  画像
- `assets/js/`
  メニューや演出などのJavaScript

## 更新の基本手順

1. 編集したい `html` を直接開いて内容を直す
2. 必要なら `assets/css/*.css` で見た目を調整する
3. ローカル確認をする
4. スモークテストを実行する
5. サーバーへ反映する

## ローカル確認

このサイトは `/aboutus.html` のような絶対パスを使っているため、ファイルを直接ダブルクリックするより、ローカルサーバーで見る方が安全です。

PowerShell で次を実行します。

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\start-local-preview.ps1
```

起動後は `http://localhost:8000/` をブラウザで開きます。

## 動作確認コマンド

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\static-site-smoke-test.ps1
powershell -ExecutionPolicy Bypass -File .\scripts\home-asset-smoke-test.ps1
powershell -ExecutionPolicy Bypass -File .\scripts\structure-smoke-test.ps1
powershell -ExecutionPolicy Bypass -File .\scripts\local-reference-check.ps1
```

## 反映時の考え方

Xserver に置くのは、基本的にこのリポジトリ直下の静的ファイルです。

- `*.html`
- `assets/`
- `.nojekyll`

逆に、以下は公開先へ置く必要がありません。

- `.github/`
- `scripts/`
- `README.md`
- `CONTRIBUTING.md`
- `LICENSE.md`
- `.gitignore`

## 補足

旧 Jekyll ソース一式は、このリポジトリの外へ退避済みです。  
必要になった場合は、ローカルバックアップか Git 履歴から戻せます。

## HTMLとPHPの境界

現行トップ・旧トップともにメールアプリから連絡できます。公開サイトにはPHPを配置しません。
旧PHPのURLは`.htaccess`の303転送で静的な連絡先・お知らせへ案内します。
`.html` / `.htm` をPHPへ渡すAddHandlerは不要です。

`node scripts/html-php-boundary-smoke-test.mjs` でPHPファイル・HTML内PHP・旧送信先の再混入とメール導線を検査します。
`node scripts/mail-contact-browser-test.mjs` は320/390/1365pxとJavaScript無効時の連絡導線を確認します。
旧PHPの原本は公開対象外の `docs/retired-php-20261022.md` とGit履歴に保持しています。
復元が必要ならPHP廃止PR全体を作業ブランチでrevertし、CI合格後に通常のXserverデプロイで反映します。
## 自動テスト後のmain反映

通常は作業ブランチのPRで `hp-release-checks` を確認します。直接反映を選ぶ場合は、最新の `origin/main` を含むコミットを `git push origin HEAD:refs/heads/verified/作業名` で送ります。このpushで必須テストが自動起動します。手動起動は診断用です。

`gh run view 実行ID --json headSha,conclusion,url` で、成功したSHAと反映するSHAが完全一致することを確認し、`git push origin 検証済みの完全SHA:refs/heads/main` で通常のfast-forwardを行います。mainが先に進んだ場合は取り込んでから再検証します。完了の引き継ぎには、テストURL、配信実行URL、公開URL、`deploy-version.txt` の値を残します。

通常のmain配信では、同じSHAの `verified/` pushで静的検査・メール導線・ミニゲームがすべて合格した記録を7日間利用できます。静的検査はランナーイメージとツールの版が一致した場合に再利用します。候補ではサイトマップなどを生成してからブラウザーで検証し、公開ファイル一式のSHA-256を記録します。mainでも同じ手順で公開ファイルを用意し、このハッシュと一致したときだけメール・ミニゲームの結果を使います。配信サマリーから検証元を確認できます。

記録がない場合や照合が一致しない場合は、該当する検査を配信前に実行します。手動配信・再実行・障害復旧では全検査を実行し、本番の版表示とゲームの実URLは配信のたびに確認します。

## Google AI Studio で編集したとき

1. 編集を始める前に「設定 → GitHub」で接続先が `katakata0522/hajikkogurashi_HP` か確認し、前回の公開後に GitHub 側で進んだ変更があれば取り込みます。アプリに未送信の編集がある場合は先に ZIP を保存します。
2. このサイトの `main` に反映するには `hp-release-checks` の合格が必要です。AI Studio の送信先が `main` と表示されているときは、Code タブの **Export options → Download as .zip file** から編集を保存します。「設定 → GitHub → changed files」で対象ファイルを確認できます。
3. 最新の `main` と ZIP を比較し、今回編集したファイルだけを作業ブランチに取り込みます。ZIP にないファイルも GitHub 側に残します。依存関係を変更したときは、このリポジトリの `package-lock.json` を npm で更新します。AI Studio の作業画像は `.aistudio/` に入ります。
4. 上記の「自動テスト後のmain反映」に従い、PR または `verified/` ブランチを使います。本番の `deploy-version.txt` に検証済みの SHA が表示されれば公開完了です。

## 配信が失敗した後の動き

main が更新されるたびに、GitHub Actions の「Deploy Static Site to Xserver」が直前の配信結果を確認します。失敗・中断した場合は、次の更新が README だけでも最新の main を検証して全体を再配信します。次の更新を待たずに復旧する場合は、失敗したステップの原因を確認してから、このワークフローを main で手動実行します。

配信の完了は、公開中の `deploy-version.txt` とミニゲームの実URLを検査した後に記録します。直前の成功記録と公開版が一致し、そこから公開対象が変わっていなければ転送を省略します。その場合、本番のSHAは最後に公開した版のままです。担当を引き継ぐときは、Actionsの実行サマリーと、検証したSHAを名前に含む `hp-verified-v1-…` 成果物を確認してください。
