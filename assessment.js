'use strict';
const userNameInput = document.getElementById('user-name');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');

assessmentButton.addEventListener(
  'click',
  () => {
    const userName = userNameInput.value;
    if(userName.length === 0) {
      return;//関数の処理を終了する
    }

    // 診断結果表示エリアを作成
    resultDivision.innerText = ''; // 表示エリアのdivの中身を空にする　<div id
    const heading = document.createElement('h3'); // <h3></h3>
    heading.innerText = '診断結果'; // <h3>診断結果</h3>
    resultDivision.appendChild(heading); // <div id='result-area'><h3>診断結果</h3>

    const paragraph = document.createElement('p'); // <p></p>
    const result = assessment(userName); //診断結果の文章
    paragraph.innerText = result; // <p>〇〇のいいところは〜です</p>
    resultDivision.appendChild(paragraph);

    //ツイートエリアの作成
    tweetDivision.innerText = '';  // ツイートエリアの中身を空にする
    const anchor = document.createElement('a') ;//aタグの(htmlエレメント)作成
    const hrefValue =
    "https://twitter.com/intent/tweet?button_hashtag=" +
    encodeURIComponent('あなたのいいところ') +
    "&ref_src=twsrc%5Etfw";
   // aタグに属性を追加
   anchor.setAttribute('href',hrefValue) ;//href属性を追加
   anchor.setAttribute('class','twitter-hashtag-button') ;//class属性を追加
   anchor.setAttribute('data-text','result') ;//data-text属性を追加
   // aタグの挟まれる文章を設定
   anchor.innerText = 'Tweet #あなたのいいところ'; //innerTextはタグの内部の文章を設定できる
   // ツイートエリアの子要素として追加
   tweetDivision.appendChild(anchor);

   //widgets.jsを読み込む
   const script = document.createElement('script'); //scriptタグを作る
   script.setAttribute('src', 'https://platform.twitter.com/widgets.js') ;//src属性を追加
   //ツイートエリアの子要素として追加
   tweetDivision.appendChild(script);
  }
);

const answers = [
  '###userName###のいいところは声です。###userName###の特徴的な声は皆を惹きつけ、心に残ります。',
  '###userName###のいいところは眼差しです。###userName###に見つめられた人は気になって仕方ないでしょう。',
  '###userName###のいいところは情熱です。###userName###の情熱に周りの人は感化されます。',
  '###userName###のいいところは厳しさです。###userName###の厳しさが物事をいつも成功に導きます。',
  '###userName###のいいところは知識です。博識な###userName###を多くの人が頼りにしています。',
  '###userName###のいいところはユニークさです。###userName###だけのその特徴が皆を楽しくさせます。',
  '###userName###のいいところは用心深さです。###userName###の洞察に、多くの人が助けられます。',
  '###userName###のいいところは見た目です。内側から溢れ出る###userName###の良さに皆が気をひかれます。',
  '###userName###のいいところは決断力です。###userName###がする決断にいつも助けられる人がいます。',
  '###userName###のいいところは思いやりです。###userName###に気をかけてもらった多くの人が感謝しています。',
  '###userName###のいいところは感受性です。###userName###が感じたことに皆が共感し、わかりあう事ができます。',
  '###userName###のいいところは節度です。強引すぎない###userName###の考えに皆が感謝しています。',
  '###userName###のいいところは好奇心です。新しいことに向かっていく###userName###の心構えが多くの人に魅力的に映ります。',
  '###userName###のいいところは気配りです。###userName###の配慮が多くの人を救っています。',
  '###userName###のいいところはその全てです。ありのままの###userName###自身がいいところなのです。',
  '###userName###のいいところは自制心です。やばいと思った時にしっかり衝動を抑えられる###userName###は評価されています。',
  '###userName###のいいところは優しさです。###userNameの優しい雰囲気や立ち振る舞いに多くの人が癒されています。',
]

/**
 * 名前の文字列を渡すと診断結果を返す関数
 * @param {string} userName ユーザの名前
 * @return {string} 診断結果
 */
function assessment(userName) {
//全文字のコード番号を取得してそれを足し合わせる
let sumOfCharCode = 0;
for (let i = 0; i< userName.length; i++){   //文字の数だけループ
  sumOfCharCode = sumOfCharCode + userName.charCodeAt(i);  //合計値を計算
}

// 文字のコード番号の合計を解答の数で割って添字の数値を求める
const index = sumOfCharCode % answers.length;
let result = answers[index];

result = result.replaceAll('###userName###', userName);
return result;
}

// テストを行う関数
function test() {
  console.log('診断結果の文書のテスト');

  //太郎
  console.log('太郎');
  console.assert(
    assessment('太郎') ===
    '太郎のいいところは決断力です。太郎がする決断にいつも助けられる人がいます。',
    '診断結果の文言の特定の部位を名前に書き換える処理が正しくありません。'
  );


  //次郎
  console.log('次郎');
  console.assert(
    assessment('次郎') ===
    '次郎のいいところは自制心です。やばいと思った時にしっかり衝動を抑えられる次郎は評価されています。',
    '診断結果の文言の特定の部位を名前に書き換える処理が正しくありません。'
  );

  //花子
  console.log('花子');
  console.assert(
    assessment('花子') ===
    '花子のいいところは眼差しです。花子に見つめられた人は気になって仕方ないでしょう。',
    '診断結果の文言の特定の部位を名前に書き換える処理が正しくありません。'
  );

  console.log('診断結果の文章のテスト終了');

  console.log('同じ名前なら、同じ結果を出力することのテスト')
  console.assert(
    assessment('太郎') === assessment('太郎'),
    '入力が同じ名前なら同じ診断結果を出力する処理が正しくありません。'
  )
  console.log('同じ名前なら、同じ結果を出力することのテスト終了')
}

test();
