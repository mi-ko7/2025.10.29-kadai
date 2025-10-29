/*ドロワー
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const drawerMenu = document.getElementById('drawer-menu');
    const closeButton = document.getElementById('close-button');
    const overlay = document.getElementById('overlay');

    // ハンバーガーアイコンをクリックしたらメニューとオーバーレイを表示
    hamburger.addEventListener('click', () => {
        drawerMenu.classList.add('is-active');
        overlay.classList.add('is-active');
    });

    // 閉じるボタンかオーバーレイをクリックしたらメニューとオーバーレイを非表示
    closeButton.addEventListener('click', () => {
        drawerMenu.classList.remove('is-active');
        overlay.classList.remove('is-active');
    });

    overlay.addEventListener('click', () => {
        drawerMenu.classList.remove('is-active');
        overlay.classList.remove('is-active');
    });
});

*/

/*faq よくあるご質問

document.addEventListener('DOMContentLoaded', () => {
    // セレクタを .faq__question に変更
    const faqQuestions = document.querySelectorAll('.faq__question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            
            question.classList.toggle('is-open');

            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });
});
*/

document.addEventListener("DOMContentLoaded", () => {
  // すべてのFAQアイテムを取得
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
    // 各アイテム内の質問部分（`faq__question`）を取得
    const question = item.querySelector(".faq__question");

    // 質問部分にクリックイベントを追加
    question.addEventListener("click", () => {
      // クリックされたアイテムに`.is-open`クラスがあれば削除し、なければ追加
      item.classList.toggle("is-open");
    });
  });
});
//ドロワー

$(function () {
  // ハンバーガーメニューがクリックされたときの処理
  $("#hamburger").on("click", function () {
    $("#drawer-menu").addClass("is-active");
    $("#overlay").addClass("is-active");
    $("#hamburger").addClass("is-active");
  });

  //閉じるボタンがクリックされたときの処理
  $("#close-button").on("click", function () {
    $("#drawer-menu").removeClass("is-active");
    $("#overlay").removeClass("is-active");
    $("#hamburger").removeClass("is-active");
  });

  // オーバーレイがクリックされたときの処理
  $("#overlay").on("click", function () {
    $("#drawer-menu").removeClass("is-active");
    $("#overlay").removeClass("is-active");
  });
});

//faq よくある質問

$(function () {
  // ページが完全に読み込まれたときに実行
  $(".faq__question").on("click", function () {
    // クリックされた要素に'is-open'クラスを付け外し
    $(this).toggleClass("is-open");

    // クリックされた要素の次の要素（回答）を表示・非表示
    $(this).next().slideToggle();
  });
});

//スワイパー

const swiper = new Swiper(".swiper", {
  loop: true, // ループ
  speed: 1500, // 少しゆっくり(デフォルトは300)
  slidesPerView: 1.5, // 一度に表示する枚数
  spaceBetween: 30, // スライド間の距離
  centeredSlides: true, // アクティブなスライドを中央にする
  autoplay: {
    // 自動再生
    delay: 1000, // 1秒後に次のスライド
    disableOnInteraction: false, // 矢印をクリックしても自動再生を止めない
  },
  // ページネーション
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  // 前後の矢印
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
// スライドの表示枚数：600px未満の場合
  slidesPerView: 1,
  breakpoints: {
    // スライドの表示枚数：600px以上の場合
    600: {
      slidesPerView: 2,
    },
    // スライドの表示枚数：768px以上の場合
    768: {
      slidesPerView: 3,
    },
    // スライドの表示枚数：1025px以上の場合
    1025: {
      slidesPerView: 4,
    },
  },

});

//スムーススクロール

//  $("a[href^=#]:not([href=#])").click(function () {
//   return false;
// });
//

// スムーススクロール

$(function () {
  // ページ内リンク（hrefが'#'で始まり、'#'単体ではないリンク）をクリックしたときの処理
  // ':not([href="#"])' は、a href="#" (ページトップなど)を除外したい場合に便利
  $('a[href^="#"]:not([href="#"])').on("click", function (e) {
    // ブラウザのデフォルトのジャンプ動作をキャンセル
    e.preventDefault();

    // 🚀 1. ドロワーを即座に非表示にする
    $("#drawer-menu, #overlay, #hamburger").removeClass("is-active");

    const href = $(this).attr("href");
    const target = $(href);

    // 要素の位置（ページの最上部からの距離）を取得
    const position = target.offset().top;

    // htmlとbody要素に対してスムーズスクロールアニメーションを実行
    $("html, body").animate(
      {
        scrollTop: position,
      },
      500,
      "swing"
    ); // 500ミリ秒かけてスクロール。'swing'で緩急をつける。
  });
});




//送信完了を押したとき

$(function() {
    // フォーム送信を処理する関数を定義
    // セレクタを 'div.contact__form-container > form' に変更
    // (contact__form-container の直下の form 要素を指定)
    $('div.contact__form-container > form').on('submit', function(e) {
        
        // フォームが実際に送信されるのを一時的に停止
        e.preventDefault(); 
        
        // 🚨 【テスト用】アラートでコードの実行を確認
        // alert("jQueryの処理が開始されました！"); 
        
        // --- サーバーサイド処理のシミュレーション部分 ---
        let submission_success = true; // テストのため成功と仮定
        // -------------------------------------------------


        // 成功の結果に応じて表示を切り替える
        if (submission_success) {
            
            // 1. フォームタイトルとフォーム本体を非表示にする
            // $(this).siblings('.contact__form-title') はそのまま使えます
            $(this).siblings('.contact__form-title').fadeOut(400); 
            
            // フォーム本体を非表示にする
            $(this).fadeOut(400, function() {
                // フォームが完全に消えた後に実行
                
                // 2. 完了メッセージ (.end-message) を表示する
                $(this).siblings('.end-message').fadeIn(400); 

                // 3. (オプション) ページ内の問い合わせセクションまでスムーズにスクロール
                $('html, body').animate({
                    scrollTop: $('#contact').offset().top
                }, 800);
            });
            
        } else {
            // 送信が失敗した場合の処理（エラーメッセージの表示）
            
            // フォームを非表示にし、エラーメッセージを表示する
            $(this).siblings('.contact__form-title').fadeOut(400); 
            $(this).fadeOut(400, function() {
                $(this).siblings('.false-message').fadeIn(400); 
                
                $('html, body').animate({
                    scrollTop: $('#contact').offset().top
                }, 800);
            });
        }
    });
});