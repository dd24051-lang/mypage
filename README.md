# webdesignb-mypage-sample

WebデザインB（第11回）の練習用アプリ「ふしぎ菓子店」です。
第8回の完成形（Google でログイン・お客さまの声の投稿・自分の投稿の削除）から始めて、ページを分け、マイページとアイコン画像を足します。

## 開き方

1. このページの右上の「☆ Star」を押す
2. 緑の「Use this template」→「Open in a codespace」を押す
3. いちばん外側に `.env.local` を作る（中身のひな形は `env.local.example`。第8回の codespace の `.env.local` と同じ値でよい）
4. 下のターミナルで `npm install` → `npm start`。右下の「ブラウザーで開く」か、ポートタブの地球儀からアプリを開く
5. Firebase の「Authentication」→「設定」→「承認済みドメイン」に、新しい codespace のドメイン（〇〇〇〇-3000.app.github.dev）を足す

使い終わったら github.com/codespaces で「…」→「Stop codespace」。

## 今日の作業

| ステップ | やること | 答え |
|---|---|---|
| 1 ページを分ける | ターミナルで `npm install react-router@7`。`src/pages` を作り、App.jsx に URL とページの組み合わせを書く | answer/1_router |
| 2 マイページ | 自分の投稿だけを `where` で取り出して並べる。投稿から、書いた人のページへ移動できるようにする | answer/2_mypage |
| 3 アイコン | 画像を 256×256 に縮小し、文字（Base64）にして Firestore の users に保存する | answer/3_avatar |

`react-router@7` の `@7` を忘れずに。最新の v8 は React 19 が必要で、このアプリ（React 18）では入らない。

## 遅れたときは

`answer` の中に、ステップごとの完成したファイルがあります。`src` の同じ場所に貼り付けてください。

| ファイル | 貼る場所 |
|---|---|
| answer/1_router/App.jsx | src/App.jsx |
| answer/1_router/components/Header.jsx | src/components/Header.jsx（新しく作る） |
| answer/1_router/pages/Home.jsx・MyPage.jsx・UserPage.jsx | src/pages/（新しく作る） |
| answer/1_router/vercel.json | いちばん外側（package.json と同じ場所） |
| answer/2_mypage/useUser.js | src/useUser.js（新しく作る） |
| answer/2_mypage/components/UserReviews.jsx・Reviews.jsx | src/components/ |
| answer/2_mypage/pages/MyPage.jsx・UserPage.jsx | src/pages/（ステップ1のものを置きかえる） |
| answer/3_avatar/components/AvatarUpload.jsx・Profile.jsx | src/components/（新しく作る） |
| answer/3_avatar/pages/MyPage.jsx・UserPage.jsx | src/pages/（ステップ2のものを置きかえる） |
| answer/3_avatar/firestore.rules | Firebase のコンソールの「Firestore」→「ルール」に全部貼って「公開」 |

answer/0_week8/firestore.rules は、第8回の終わりのルールです。

## つまずきやすいところ

- マイページで「The query requires an index」と出たら：開発者ツールのコンソールにあるリンクを開き、「インデックスを作成」を押して数分待つ
- 公開サイトで /mypage を開くと 404 になる：`vercel.json` をいちばん外側に置いてプッシュする
- アイコンを保存すると permission-denied：answer/3_avatar/firestore.rules をルールに貼って「公開」したか確かめる
- 写真を選んでも何も起きない：iPhone の HEIC 形式は、パソコンの Chrome では読めないことがある。スクリーンショットや JPEG で試す

## ファイルの場所

```
.gitignore             Git に入れないファイルの一覧（.env.local も入っている）
env.local.example      .env.local のひな形（このファイルにはキーを書かない）
public/img/            商品の画像
src/App.jsx            画面全体
src/firebase.js        Firebase の設定（値は .env.local から読む）
src/components/        コンポーネント（Login・LikeButton・Reviews・ProductList・ProductCard）
answer/                各ステップの答え
```
