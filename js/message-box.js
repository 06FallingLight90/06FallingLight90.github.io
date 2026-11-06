//此文件存储对话框相关的js

//=======================数据部分================================

//背景图与对应消息的唯一数据源在 js/backgrounds.js（window.__bgData），此处仅引用
const backgrounds = window.__bgData || [];

// 后续随机消息池
const randomMessages = [
  "谢谢惠顾~",
  "奇怪的话？那是从网上得来的。",
  "试试修改message-box.js!!",
  "联系我获取背景原图！",
  "涧户寂无人，纷纷开且落",
  "点击输入文本",
  "啊啊，法的世界里充满了光辉。",
  "一万年太久，只争朝夕",
  "我心中的宝藏更胜世间荣耀。",
  "接纳了一切的颜色，才为洁白啊",
  "这期神了",
  "我站着看着她的灯，无用地消失在众光之中"
];


//=======================功能部分========================================


const body = document.body;
const messageBox = document.getElementById('messageBox');
const messageText = document.getElementById('messageText');



/**
 * 设置随机背景图（打开时调用）
 * 优先复用 main-page.html head 内联脚本已预加载的背景（window.__bg），
 * 避免二次随机导致预加载失效；脚本未执行时现场随机兜底。
 */
function setRandomBackground() {
  let randomIndex;
  let url;

  if (window.__bg && Number.isInteger(window.__bg.index)) {
    randomIndex = window.__bg.index;
    url = window.__bg.url;
  } else if (backgrounds.length > 0) {
    randomIndex = Math.floor(Math.random() * backgrounds.length);
    const w = window.matchMedia('(max-width: 768px)').matches ? 1080 : 1920;
    url = `./images/background/webp/${backgrounds[randomIndex].file}-${w}.webp`;
  } else {
    // js/backgrounds.js 未加载成功时放弃设背景，保证消息功能不受影响
    return null;
  }

  const selected = backgrounds[randomIndex];

  // 设置背景图
  body.style.backgroundImage = `url('${url}')`;


  console.log('已选择背景:', selected.message);
  return selected;
}

/**
 * 显示对话框（可指定消息）
 */
function showMessage(msg) {
  messageText.innerText = msg;
  messageBox.classList.add('show');

  // 5秒后隐藏
  setTimeout(() => {
    messageBox.classList.remove('show');
  }, 5000);
}

/**
 * 获取随机消息（从随机池）
 */
function getRandomMessage() {
  const randomIndex = Math.floor(Math.random() * randomMessages.length);
  return randomMessages[randomIndex];
}

/**
 * 获取随机消息（从api）
 */
async function getApiMessage() {
  try {
    const res = await fetch('https://v1.hitokoto.cn/');
    const data = await res.json();
    return data.hitokoto;  // 返回中文句子
  } catch (err) {
    // API失败时的备用消息
    return "检查一下你的网络连接如何？？";
  }
}


window.addEventListener('load', () => {
  // 随机选择背景图
  const selectedBg = setRandomBackground();

  // 延迟一点显示对应对话框
  if (selectedBg) {
    setTimeout(() => {
      showMessage(selectedBg.message);
    }, 1000);
  }

  // 后续随机播放（15秒间隔）
  setInterval(async () => {
    let msg;

    // 随机决定用API还是本地
    if (Math.random() > 0.5) {
      msg = await getApiMessage();
    } else {
      msg = getRandomMessage();
    }

    showMessage(msg);
  }, 15000);
});