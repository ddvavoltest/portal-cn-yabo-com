// public/site-helper.js
(function() {
  'use strict';

  var config = {
    portalUrl: 'https://portal-cn-yabo.com',
    keywords: ['亚博体育', '体育赛事', '在线娱乐'],
    cardTitle: '欢迎访问亚博体育官网',
    cardDescription: '获取最新的体育赛事资讯和在线娱乐服务。',
    badgeStyle: {
      background: '#ffc107',
      color: '#333',
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: 'bold',
      display: 'inline-block',
      margin: '4px'
    },
    cardStyle: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '280px',
      background: '#ffffff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      borderRadius: '8px',
      padding: '16px',
      zIndex: '9999',
      border: '1px solid #e0e0e0',
      fontFamily: 'Arial, sans-serif'
    },
    closeButtonStyle: {
      float: 'right',
      cursor: 'pointer',
      background: 'transparent',
      border: 'none',
      fontSize: '18px',
      color: '#999'
    }
  };

  function createCard() {
    var card = document.createElement('div');
    card.id = 'site-helper-card';
    applyStyles(card, config.cardStyle);

    var closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    applyStyles(closeBtn, config.closeButtonStyle);
    closeBtn.addEventListener('click', function() {
      document.body.removeChild(card);
      showNotification('提示卡片已关闭');
    });
    card.appendChild(closeBtn);

    var title = document.createElement('h4');
    title.textContent = config.cardTitle;
    title.style.margin = '0 0 8px 0';
    title.style.color = '#222';
    card.appendChild(title);

    var desc = document.createElement('p');
    desc.textContent = config.cardDescription;
    desc.style.margin = '0 0 12px 0';
    desc.style.color = '#555';
    desc.style.fontSize = '14px';
    card.appendChild(desc);

    var badgeContainer = document.createElement('div');
    badgeContainer.style.marginTop = '8px';

    config.keywords.forEach(function(keyword) {
      var badge = document.createElement('span');
      badge.textContent = keyword;
      applyStyles(badge, config.badgeStyle);
      badgeContainer.appendChild(badge);
    });

    card.appendChild(badgeContainer);

    var link = document.createElement('a');
    link.href = config.portalUrl;
    link.textContent = '立即访问';
    link.target = '_blank';
    link.style.display = 'block';
    link.style.marginTop = '12px';
    link.style.color = '#1976d2';
    link.style.textDecoration = 'underline';
    link.style.fontWeight = 'bold';
    card.appendChild(link);

    document.body.appendChild(card);
  }

  function showNotification(text) {
    var notif = document.createElement('div');
    notif.textContent = text;
    notif.style.position = 'fixed';
    notif.style.bottom = '80px';
    notif.style.right = '20px';
    notif.style.background = '#4caf50';
    notif.style.color = '#fff';
    notif.style.padding = '10px 16px';
    notif.style.borderRadius = '6px';
    notif.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
    notif.style.fontSize = '14px';
    notif.style.zIndex = '10000';
    document.body.appendChild(notif);
    setTimeout(function() {
      if (notif.parentNode) {
        notif.parentNode.removeChild(notif);
      }
    }, 3000);
  }

  function applyStyles(el, styles) {
    for (var key in styles) {
      if (styles.hasOwnProperty(key)) {
        el.style[key] = styles[key];
      }
    }
  }

  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        createCard();
      });
    } else {
      createCard();
    }
    console.log('Site helper loaded for ' + config.portalUrl);
  }

  init();
})();