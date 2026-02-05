$(function() {
  $('#page-top a').click(function(e) {
    // ページ内リンクのデフォルト動作（瞬時に移動）をキャンセル
    e.preventDefault();
    
    var speed = 500;
    // スムーズスクロールの実行
    $('html, body').animate({
      scrollTop: 0
    }, speed, 'swing');
    
    return false;
  });
});