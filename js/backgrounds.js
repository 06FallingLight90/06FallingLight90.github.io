//背景图唯一数据源：新增背景图时只需在 __bgData 中加一条 { file, message }，
//并确保 images/background/webp/ 下存在 <file>-1920.webp 和 <file>-1080.webp 两个文件。
//本文件在 <head> 中同步加载：尽早随机选图并注入 preload，使背景图与 CSS/JS 并行下载。
window.__bgData = [
  { file: 'library-lwz',     message: '李文正图书馆，乃是东南大学的主馆。' },
  { file: 'forbidden-city',  message: '受命于天，既寿永昌！！--摄于北京' },
  { file: 'auditorium',      message: '中央大道的梧桐发枯，那是又过去了一年。' },
  { file: 'confucius-temple', message: '秦淮灯月，尚可得乎？--摄于南京' },
  { file: 'canal-museum',    message: '若无水殿龙舟事--摄于扬州' },
  { file: 'jinshan-temple',  message: '金山亦绝矣--摄于镇江' },
  { file: 'xian-sunset',     message: '西风残照，汉家陵阙--摄于西安' },
  { file: 'chongqing-hyd',   message: '冷色调的江与山之城--摄于重庆' },
  { file: 'luoyang',         message: '条件艰难的神京车轨--摄于洛阳' },
  { file: 'fdlz',            message: '记得十月要来文科楼ww' },
  { file: 'autumnsky',       message: '"我已经恋上南京的天空了"' },
  { file: 'fumo-satori',     message: '想起「盛开郁金香」' },
  { file: 'rocokingdom',     message: '我对万物的热情始终没有褪色，很好' }
];

(function () {
  var list = window.__bgData;
  var i = Math.floor(Math.random() * list.length);
  var w = window.matchMedia('(max-width: 768px)').matches ? 1080 : 1920;
  var url = './images/background/webp/' + list[i].file + '-' + w + '.webp';

  // 记录预选结果，供 js/message-box.js 复用，避免二次随机
  window.__bg = { index: i, url: url };

  var link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.href = url;
  document.head.appendChild(link);
})();
